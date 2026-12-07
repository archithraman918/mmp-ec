import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Folds every stylesheet and script into index.html so the result is one file
 * that runs from `file://`. Browsers refuse to load external module scripts
 * over `file://` (CORS treats the page origin as `null`), which is why the
 * standalone build also emits a classic script rather than an ES module.
 */
function inlineEverything(): Plugin {
  return {
    name: 'inline-everything',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const html = Object.values(bundle).find(
        (f) => f.type === 'asset' && f.fileName.endsWith('.html'),
      )
      if (!html || html.type !== 'asset') return

      let source = String(html.source)
      const consumed: string[] = []

      for (const file of Object.values(bundle)) {
        if (file.type === 'asset' && file.fileName.endsWith('.css')) {
          const tag = new RegExp(`<link[^>]+href="[^"]*${file.fileName}"[^>]*>`)
          if (!tag.test(source)) continue
          const css = String(file.source)
          // A replacer function keeps `$&` and friends literal.
          source = source.replace(tag, () => `<style>\n${css}\n</style>`)
          consumed.push(file.fileName)
        }
        if (file.type === 'chunk' && file.isEntry) {
          const tag = new RegExp(`<script[^>]+src="[^"]*${file.fileName}"[^>]*></script>`)
          if (!tag.test(source)) continue
          // A literal `</script` in a string would close the element early.
          const code = file.code.replace(/<\/script/gi, '<\\/script')
          // An inline script cannot be deferred, so it has to run after #root
          // exists rather than wherever the tag happened to sit.
          source = source
            .replace(tag, '')
            .replace('</body>', () => `  <script>\n${code}\n  </script>\n  </body>`)
          consumed.push(file.fileName)
        }
      }

      // Preload hints point at files that no longer exist once everything is inline.
      source = source.replace(/<link[^>]+rel="modulepreload"[^>]*>\s*/g, '')

      html.source = source
      for (const name of consumed) delete bundle[name]
    },
  }
}

// Relative base + hash routing so the build can be opened directly from the
// filesystem, handed to students on a flash drive, or dropped on any static host.
export default defineConfig(({ mode }) => {
  const standalone = mode === 'standalone'
  return {
    base: './',
    plugins: [react(), tailwindcss(), ...(standalone ? [inlineEverything()] : [])],
    build: {
      outDir: standalone ? 'standalone' : 'dist',
      // The single-file build has to carry its fonts, images and icons inline too.
      assetsInlineLimit: standalone ? Number.MAX_SAFE_INTEGER : 4096,
      cssCodeSplit: false,
      chunkSizeWarningLimit: standalone ? 4000 : 700,
      rolldownOptions: standalone
        ? { output: { format: 'iife', inlineDynamicImports: true, entryFileNames: 'app.js' } }
        : {},
    },
  }
})
