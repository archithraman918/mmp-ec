# Where Am I? — An Interactive Study of Dennett's Thought Experiment

A browser-based teaching tool built around Daniel Dennett's "Where Am I?" (in
*Brainstorms*, Bradford Books, 1978), written for **Rutgers Philosophy 329:
Minds, Machines and Persons**.

The essay is easy to read and very hard to hold in your head. Dennett keeps
adding apparatus — a brain in a vat, a body on radio control, a second body, a
computer duplicate, an unmarked switch — until the reader can no longer say
where Dennett is, or how many of him there are. This application lets students
*operate* that apparatus instead of trying to picture it, and then asks them
what the apparatus can and cannot settle.

It runs entirely in the browser. There is no server, no account, no tracking,
and no network request of any kind.

---

## Quick start for instructors

You do not need to install anything to use this in class.

**Option 1 — open one file.** Download `standalone/index.html` and double-click
it. That single file contains the entire application: every diagram, every
question, every animation. It works with no internet connection, from a flash
drive, from a desktop, from a locked-down classroom machine.

**Option 2 — send students a link.** If the project is published to GitHub
Pages (see *Hosting* below), share the URL. Nothing is installed on the
student's machine.

Either way, student work is saved in that browser's local storage and never
leaves the device.

---

## What is in it

Seven sections, reachable from the top navigation.

| Section | What it does |
| --- | --- |
| **Introduction** | Frames the question and the cast, and explains how to read the rest. |
| **Story Mode** | Seven chapters following the essay. Each one asks for a prediction, lets the student change the apparatus, then reveals what happens and invites a revision. |
| **Identity Laboratory** | The full simulator, with no narrative constraints. Every switch, pathway and processor is under the student's control. |
| **Theory Explorer** | Four theories of personal identity run against five scenarios from the essay, with each verdict and each failure spelled out. |
| **Concept Map** | Eighteen concepts in two clusters, each with a definition, an example, where it appears in the reading, and the misconception it usually attracts. |
| **Knowledge Assessment** | A short pre-test, fifteen questions with explained feedback, three ungraded reflections, a matched post-test, and a summary of what to review. |
| **Instructor Guide** | Learning objectives, a classroom demonstration, discussion questions, the common misconceptions, and the answer key. |

### Story Mode chapters

1. **Meet the Characters** — Yorick, Hamlet, Fortinbras, Hubert, and the one
   thing none of them is.
2. **The Brain Extraction** — the brain goes into the vat; every nerve becomes
   a radio link.
3. **Where Is "Here"?** — Dennett tries to think himself into the vat and cannot.
4. **Disconnection** — the links fail one at a time under Tulsa.
5. **Fortinbras** — a new body, the same brain.
6. **Hubert** — a computational duplicate receiving the same input.
7. **Divergence** — the two processors come apart, and the switch has no labels.

### The Identity Laboratory

The laboratory is the heart of the application, and everything else is a
constrained view onto it. A student can:

- Switch which processor drives the body, with or without seeing which one is
  selected
- Enable and disable vision, hearing, touch, speech and limb movement
  independently
- Route sensory input to one processor, both, or neither
- Change the connected body, or disconnect every body at once
- Hold the processors in synchrony or drive them apart by degrees
- Switch between the external view of the apparatus and the first-person view
- Compare, side by side, what each processor *receives* against what the body
  actually *executes*
- Connect a second body in an explicitly marked hypothetical sandbox

Eight presets jump straight to the configuration that matches a point in the
essay, so a demonstration does not require setting twelve switches by hand.

---

## Philosophical commitments

The application is deliberately careful about a set of claims that interactive
simulations tend to smuggle in.

- Dennett does not settle where he is, and neither does this application. No
  screen tells the student the right answer to the location question.
- Personal identity, consciousness, agency and spatial location are kept
  distinct. A student can produce states where they come apart, which is the point.
- Flipping the master switch moves *control of the body*. The application never
  says that it moves a person or a stream of experience.
- Severing a pathway removes input or output. It is never described as
  switching off experience.
- When Yorick and Hubert produce identical behaviour, the application says only
  that the behaviour is identical. It does not conclude that they are one
  person, or that both are conscious.
- The second body is labelled **hypothetical** everywhere it appears, including
  in the diagram, the readout and the prose, because it does not occur in the
  essay. Dennett raises it and declines to run it.
- Hubert is a brain-duplicating processor as the essay stipulates. The
  application says explicitly that this is a granted premise and that it is not
  a description of a present-day language model.
- Narrative events, interpretations and hypotheticals are visually distinguished
  throughout.
- All explanations are original. The essay is cited and quoted only in short
  fragments; the full text is not reproduced here and is not included in this
  repository.

---

## Privacy

There is no backend. Predictions, revisions, reflections, quiz answers and
progress are written to `localStorage` under a single key
(`where-am-i:progress:v1`) on the student's own machine. Nothing is transmitted,
logged or shared. The settings menu in the top right has a **Reset all
progress** control that clears that key completely.

A practical consequence: progress does not follow a student between browsers or
devices, and clearing browser data clears it.

---

## Accessibility

- Every control is a real focusable element and is operable from the keyboard,
  including the concept map, which is mirrored by a full keyboard-navigable list.
- Colour is never the only carrier of meaning. Signal direction is also shown by
  arrowheads, dash patterns and text; processor control is also stated in words.
- The application honours `prefers-reduced-motion`, and also offers a manual
  motion toggle in the header for students whose system setting is not set.
- Layouts are tested at 390 px and 1440 px with no horizontal overflow.
- Diagram elements carry accessible titles, and state changes are reflected in
  text rather than in animation alone.

---

## Development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:5173
```

Other scripts:

```bash
npm run typecheck          # TypeScript, no emit
npm run build              # static site into dist/
npm run build:standalone   # single self-contained file into standalone/
npm run build:all          # both
npm run preview            # serve the dist/ build locally
```

Two verification helpers live in `scripts/`. They use Playwright, which is
already a dev dependency:

```bash
node scripts/shoot.mjs       # screenshots every route at desktop and mobile,
                             # and fails on console errors or horizontal overflow
                             # (needs `npm run dev` running)
node scripts/filecheck.mjs   # loads standalone/index.html over file:// and
                             # checks that every route renders and persists
```

### How the simulation is built

There is one state object and one function. `src/sim/model.ts` defines
`SimulationState` — every switch, pathway, processor and body in the system —
and `deriveSystem()` turns that state into a `SystemReport` describing what each
processor receives, what it intends, what the body does, and what the apparatus
cannot reveal.

Every diagram, animation, readout, caption and warning in the application reads
from that one report. Nothing renders from its own private idea of what is
happening, which is why the picture and the prose cannot contradict each other.
If you want to change the behaviour of the simulation, change `deriveSystem()`
and the whole interface follows.

```
src/
  sim/model.ts        state model and derivation (start here)
  sim/context.tsx     provider, reducer, presets
  state/progress.tsx  localStorage persistence and the motion preference
  components/viz/     SVG diagrams, glyphs, readouts, first-person view
  components/ui/      panels, buttons, toggles, prediction blocks
  data/               characters, chapters, concepts, theories, assessment
  pages/              the seven sections
```

---

## Hosting

**GitHub Pages.** The repository includes a workflow at
`.github/workflows/deploy.yml`. In the repository settings, open **Pages** and
set **Source** to **GitHub Actions**. Every push to `main` then rebuilds and
publishes the site automatically.

**Any other static host.** Run `npm run build` and upload the contents of
`dist/`. Netlify, Vercel, Cloudflare Pages, an institutional web directory and a
Canvas file upload all work. The build uses relative paths and hash-based
routing, so it does not need to be served from the root of a domain and does not
need any server-side rewrite rules.

**No host at all.** Run `npm run build:standalone` and distribute
`standalone/index.html`. One file, no server, no internet.

---

## Using it in class

The Instructor Guide inside the application has the full version. In short:

- **A ten-minute demonstration** runs from the Identity Laboratory presets:
  extract the brain, cut the links under Tulsa, re-embody in Fortinbras, reveal
  Hubert, then conceal the switch and ask the room who is in control. The final
  step is the argument.
- **Independent use** takes roughly 45 to 60 minutes end to end, and students
  can stop and resume because progress is saved locally.
- **The pre-test and post-test are matched question for question**, so the
  summary screen shows a student exactly which concepts moved.

---

## Source

Daniel C. Dennett, "Where Am I?", in *Brainstorms: Philosophical Essays on Mind
and Psychology* (Montgomery, VT: Bradford Books, 1978), 310–323.

This application is an independent study aid. It is not affiliated with or
endorsed by Dennett's estate or his publishers, and it is not a substitute for
reading the essay.

## License

MIT, for the code and the original explanatory text in this repository.
