# @cela/design

**Ink, for Vue.** Ink is the shared design system for the proactive assistant and Sidecar. Agents do the work; a person hands it over, answers the few things that need them, and signs off. The interface is simple because the hard things happen behind the curtain.

**1.0 is a new library.** Nothing from 0.1 is kept: no component, no token name, no directive, no glass. [Coming from 0.1](#coming-from-01) lists what replaces what, and how an app stays on the old library until it is ready.

This repository is `cela-sage/design`. Every app installs `github:cela-sage/design`.

- [Use it](#use-it)
- [Principles](#principles), and the rules for voice, colour, type, shape, motion and agents that follow from them
- [Components](#components), with a how-to for each in [COMPONENTS.md](./COMPONENTS.md)
- [FILM.md](./FILM.md): how to draw a film of your own with Ink's liquid engine
- [FACES.md](./FACES.md): the agents' faces, and which plant leads what
- [DRAWINGS.md](./DRAWINGS.md): the parts an agent names when it draws a picture or a widget in a chat
- [ICONS.md](./ICONS.md): the icon set, how one is drawn on demand, and the name each Lucide icon maps to
- [Working on the package](#working-on-the-package)

## Use it

Import the stylesheet once. It holds the tokens and the classes several components, or your own markup, share; a component used on its own brings its styles with it:

```ts
// nuxt.config.ts
css: ["@cela/design/css"]
```

Load the fonts in the app. The package names **Geist** and **Geist Mono** (400 and 500) and ships neither.

Then import components by name:

```vue
<script lang="ts" setup>
import { AskCard, StatusLine } from "@cela/design";
</script>

<template>
  <StatusLine :agent="{ name: 'Nova', state: 'working' }" time="now">Nova is planning rate limiting</StatusLine>

  <AskCard
    title="Merge rate limiting on login?"
    reason="Five failed sign-ins lock an account for 15 minutes. Every check passes."
    action="Merge it"
    dismiss="Look first"
    risk="Push"
    runs="merge, then deploy to staging"
    @action="merge"
  />
</template>
```

A Nuxt app can register `node_modules/@cela/design/components` as a components directory instead, with `extensions: ["vue"]` so the stories beside them are left out.

**The editor.** `CodeEditor` and `DiffEditor` are Monaco in Ink, from `@cela/design/editor`, so the few megabytes of Monaco stay out of every page that shows no code. The app adds `monaco-editor` itself. See [COMPONENTS.md](./COMPONENTS.md#editor).

**Themes.** Dark is the default. Put `data-theme="light"` on `<html>`, or on any element to draw that subtree light, and `data-theme="dark"` to force a subtree dark.

**Your own layout.** Style the app's own markup with the same tokens, either as custom properties (`var(--surface)`, `var(--space-4)`) or, in a Tailwind app, as utilities:

```css
@import "tailwindcss";
@import "@cela/design/css";
@import "@cela/design/css/tailwind";
```

That gives `bg-surface`, `text-ink-secondary`, `border-line`, `rounded-lg`, `shadow-float` and `duration-quick`, and switches Tailwind's own palette off, so there is one set of colours. The type styles are classes, `ink-text-title`, `ink-text-body` and `ink-label`, and utilities too, so a scoped style can `@apply ink-text-body`, and so are `ink-breathe` and `ink-quote`.

**Tokens** live in `tokens.json`, which says what every one is for. `css/tokens.css` and the Swift package are generated from it.

## Principles

**Calm**

1. **Charcoal, off-white, and one inversion.** Screens are built from `canvas`, `surface`, `ink` and the grey `ink-*` steps. Neither theme holds pure black or pure white: at full screen the one is a hole and the other glares. The only fill that shouts is `invert` with `on-invert` on it, and it always means the same thing: this is what you do now.
2. **Colour means an agent.** Nothing else has a colour at rest. Every agent's face keeps its colour, with its eyes open while it runs and shut while it doesn't, and a live mark takes the colour of its agent: a working one's dot pulses and ripples, a thinking one's only pulses, an unread thread shows its last writer's. Colour says who, eyes say awake, motion says now, the word says what.
3. **Loud only when you're needed.** Working and Thinking are colour and motion, never a fill. Only Needs you inverts, and only Failed is red. Never invert anything for decoration.
4. **Nothing shows until it has something to say.** A count appears above zero, a second line appears when something is off, a control appears when it can be used. An empty row is the calm state, not a gap to fill. The window frame holds ten things and no more.

**Delegation**

5. **Behind the curtain.** While an agent works the person sees one `StatusLine` that changes in place. When it is done they see one folded `Trace`. The machinery (tool calls, messages between agents) shows only on a press.
6. **Act first.** An agent does whatever can be undone, then reports it. It stops only for a push, a delete, a spend or a real choice, and asks once. It never hands work back as a command for the person to run.
7. **One decision per card.** An `AskCard` asks one thing, shows the evidence, and puts the real verb on its one filled button. A `QuestionCard` offers lettered ways forward and always "Something else". Both are answered in place.
8. **One count, one place.** Everything that waits on the person is counted once, beside the Chief of Staff: "2 need you". There is no bell and no toast when something arrives. A count of what waits on the person is a white circle wherever it stands (`Badge` with `needs`), and any other count is a plain grey number beside its word.

**Clarity**

9. **Names, never ids.** Nothing on screen is called by an id, a slug, a hash or a key. A thing is called by its name, and inside a sentence it is a `Tag` that opens it.
10. **Fills, not outlines.** Depth comes from the grey steps: `canvas`, then `surface`, then `surface-raised`. Controls are filled, never outlined. A `line` hairline is for where two areas of the same grey meet, so a pane's head takes one only while text scrolls under it, through `ink-scroll-edge` on the box around the scroller with `data-edge` set, or where a box that scrolls itself meets a fixed part beside it through `ink-scroller` with `useScrollEdge`'s `start` and `end` as `data-edge-start` and `data-edge-end`, and a box that scrolls sideways takes it on the side that has more through `ink-scroll-edge-x` on the box around it with `useScrollEdge(scroller, "x")`, never on a border. The one border is a pane's, a `surface` card on the `canvas`, which takes one `line` hairline round it through `ink-pane`, so every pane has the same edge, and only layers that float (menus, popovers, toasts, tooltips, a sheet over a pane) take `shadow-float`, whose own ring is their one edge (`ink-float`).
11. **Press a pill, read a rectangle.** Anything you press is a pill or a circle: buttons, chips, tabs, tags, the composer. Anything you only read is a rectangle: badges and state pills. A key hint is plain grey text with no box.
12. **Standard things stay standard.** A board has Backlog, Todo, In progress, Review and Done, in that order. Calm comes from showing less on a familiar shape, never from inventing a new one.

**Durable**

13. **It must survive one bit.** Every layout is legible in pure black on white, so it works on the phone, the desk display and a thermal printer. Colour never carries meaning alone: every live mark has a shape and a word, so avatars print in `ink` (`mono`) and marks lose nothing.
14. **Flat interface, living agents.** Panels, cards and controls are flat, still and without colour. Agents, and the live marks that stand for them, are the only things with colour, and agents the only things with depth. The depth comes from how they move, never from gradients, highlights or shadows.

**Moving**

15. **A moment is a motion graphic.** Ink moves three ways: type that rises through a mask, ink that flows like liquid and joins where it touches, and lines and numbers that draw themselves. A first run, an arrival, a hero and the film are scenes made of those three, in one ink, and each one ends as the screen the person then uses. The working interface stays still: a scene plays where the person arrives or waits, never over their work. Ink answers the hand in one case, when something is given to an agent or comes out of one ([Live ink](#live-ink)).
16. **One space, not a stack of pages.** Sidecar is one place the person moves through. They zoom into a thing and back out; things grow, fold and move, but never vanish and get replaced. Whatever opens grows out of what was pressed, keeps the work around it in view, and closes the way it came: a menu is its own button, grown. Only a real interruption, such as confirming a delete, stops the person with a modal.

**Growing**

17. **Whoever leads grows.** Whoever leads a project or a domain is a plant, and everyone who works for them is a plain shape, so a head says who leads. A project's lead is a seedling with two leaves, the helper that splits off it a sprout with one, and a domain's lead the plant that does what its job does: a sunflower turns to whoever is there, so it is sales. A plant is soft and alive, so an agent is somebody before it is a job. [FACES.md](./FACES.md) says how to choose one and how to draw it.

## Voice

- Sentence case everywhere, including buttons and titles: "Approve and send", not "Approve And Send".
- Agents speak in the first person and get to the point: "I drafted a reply. Your calendar is free at 15:00." People are "you".
- Lead with the decision, then the reason: "Send reply to Luca about Thursday?" then "He asked to move the demo."
- Buttons carry the real verb: Merge it, Sign off, Send back, Wake and ask. Never "OK" or "Submit", and not "Approve" when a truer verb exists.
- A status line is the agent and a present-tense verb: "Nova is planning rate limiting".
- A number always has its word: "4 need you", "Weekly usage 13%". A bare number is noise.
- Say a rule once, at the moment it matters ("Your answer wakes Auth."). Never leave an explanation on screen for good.
- Call things by their names. Never write an id, a slug or a hash where a person will read it.
- No emoji, no exclamation marks, no "Oops". Errors say what happened and what to do next.
- Numbers as digits, times in 24-hour format in briefs ("09:30"), relative times in lists ("2 min ago").
- The state words are fixed: Needs you, Failed, Working, Thinking, Blocked, Done, Idle. Working means a tool is running; Thinking means the agent is reading, reasoning or writing with no tool open. Unread is a flag on a thread, not a state, and Offline is presence, not a state.

## Colour

- Page background is `canvas`; panels and cards are `surface`; the composer, hovered and selected rows are `surface-raised`. Never stack two raised layers: inside a raised card, a fill steps down to `surface` (the stylesheet does this through `--ink-fill`).
- Text is `ink`, then `ink-secondary` for descriptions and previews, then `ink-tertiary` for timestamps, counts and placeholders. `ink-disabled` is for disabled labels only.
- Controls are filled, not outlined: a secondary button, an input, a chip and a tag sit on `surface-raised`. Separate two areas of the same grey with `line` (1px). `line-strong` is kept for the composer's focus ring, a pressed chip and the connectors of the org chart.
- `invert` is used once per view for the primary action, and for anything that waits on the person (the Needs you state, an attention count on a tab). Text on it is `on-invert`. Needs you takes no colour: `invert` alone makes it the loudest thing on screen.
- `success`, `danger` and `caution` appear only where meaning requires it. `success` is a passed check, an added line and a Done not yet seen, which turns grey once seen. `danger` is a failure, a removed line, the words of a button that cannot be undone, and Failed, which means the connection was lost. `caution` is the hollow dot of Blocked and nothing else. Never fill a control with any of them. Each always comes with a glyph or a word (check and +, x and -, a hollow dot and Blocked), so meaning never rests on hue alone. Diff rows use `diff-add-bg` and `diff-remove-bg` behind `ink` text.
- The `code-*` colours colour code and nothing else, in a chat's code block, a diff's rows and the editor: `code-keyword` violet, `code-function` sky, `code-string` lime, `code-number` amber, `code-type` teal, `code-error` the values of `danger` and `code-comment` the values of `ink-tertiary`. Their dark values are the agent hues, and their light values are a step darker on the same hues, so each clears 4.5:1 on canvas, surface and surface-raised in both themes. An app's editor reads them from `tokens.json` and keeps no colour of its own.
- The `agent-*` colours (amber, lime, teal, sky, iris, violet, pink, lemon, mint, cobalt, orchid, clay) are the bodies of agent avatars and that agent's live marks: its Working and Thinking dots, with a tint of the colour behind the word (18% in dark, 12% in light), the Unread dot of a thread it last wrote in, and the `Bubble` of what it says, a 20% tint over `surface-raised`. One more thing wears it: the one part that matters in a drawing that agent makes, with its words in `on-agent` ([DRAWINGS.md](./DRAWINGS.md)). Never set text, a control, any other background or the rest of a chart in them. There is no red, orange or green among them, so an agent is never mistaken for `danger`, `caution` or `success`. The Chief of Staff takes no colour: its face is the `chief` tokens, pale in both themes. The lead of a project takes the main colour of the project's logo, the one colour that is not a token.
- Dark is the first theme and the default. The greys of both themes are neutral, and each step up is light enough that a panel stands off the `canvas` by its own shade, not only by its hairline.
- Light is a grey room, and its steps run the same way as dark's: `canvas` is the darkest ground, `surface` a step lighter, `surface-raised` the lightest. So what is raised is always the lighter part, in both themes.
- Light is a full theme, not an afterthought: every pair above holds 4.5:1 or better in both.

## Type

- Set everything in Geist; set code, commands, paths and ids in Geist Mono.
- Two weights only: 400 and 500. Display styles (`display-xl`, `display`, `title`) are 400 with tight negative tracking; never bold a headline, except the one line a scene is built on, which is 500.
- Emphasis inside a style takes its strong twin at 500, never a weight class beside it: `body-strong`, `small-strong`, `caption-strong` and `meta-strong` keep their base's size and line, so a word turns strong with no pixel of its line moving.
- Desktop body is `body` (14/20); phone body is `body-lg` (16/24).
- `heading` is the decision line of a review card. `label` names a group: a menu's group, a list's section, a table's column. It is sentence case in `ink-tertiary`, never small capitals.
- Use tabular numbers (`font-variant-numeric: tabular-nums`) anywhere numbers line up: times in the brief, counts, line numbers.

## Space, size and shape

- Everything sits on a 4px grid: `space-1` to `space-16`.
- Controls are `control-md` (32px) on desktop and `control-lg` (40px) on sign-in and the phone. Anything tappable on the phone has a `touch-target` (44px) hit area.
- The roster sidebar is `sidebar-width` (248px). Reading columns (review queue, channel, brief) stop at `column-width` (640px).
- Corners follow the rule "press a pill, read a rectangle". `radius-full` for everything you press (buttons, icon buttons, chips, tabs, tags, the composer) and for avatars. `radius-xs` for badges and `radius-sm` for state pills, which you only read. `radius-md` for diffs, `radius-lg` for every row that lights up, inputs, tooltips and an open trace, 16px for board cards, `radius-xl` for what floats, such as a menu or a toast, and for cards: an ask, a question, a review, an agent, a brief.

## Focus and states

- Keyboard focus is a solid 2px `focus-ring` outline with a 2px offset on every interactive element. The composer shows focus with a thin `line-strong` ring inside its pill.
- A menu's field shows focus as the composer does, with a thin `line-strong` ring, because it always holds the focus.
- Hover lifts the background one grey step over `duration-quick`: to `surface-raised`, or to `line` for something already raised. Selection uses the same background plus `aria-current`.
- Disabled controls keep their fill and take `ink-disabled` words; a disabled primary button falls back to `surface-raised`.

## Motion

- Respond on press, not on release: buttons scale to 0.97 over `duration-instant`.
- Only the thing that changed moves. Never slide or reflow a parent container because a child updated.
- Default easing is `ease-out`, and what travels takes `ease-in-out` ([Timing](#timing)). Agent avatars are the exception: they act pose to pose, with short moves and long holds, and a change of state is a turn of the head, never a cut.
- An avatar's moves have weight. A hop gathers first (squash), rises while slowing, falls while speeding up, then lands and settles. A step across comes with a small tap of the body. Nothing moves at one flat speed.
- The interface has two loops, both every 2s. Thinking, and anything else running, pulses: it fades to 0.2 and back on `ease-in-out`, and a live dot also shrinks to 0.7 as it fades (`ink-breathe-dot`); a line of text only fades, through the class `ink-breathe`, which is a Tailwind utility too. Working pulses the same way and ripples too: on every beat a ring of its colour fades in as it leaves the dot and fades out as it grows, on `ease-out` (`ink-ripple`). The dot and the ring are separate layers, so the pulse never dims the ring. Working and Thinking are the only states that move; every other mark is still.
- The working interface never flashes, bounces or spins. Avatars may: a spin when one finishes and a head shake when one fails happen once; the hop of an agent that needs you repeats every few seconds until it is answered, and it is the only repeating jump on a screen.
- A review card that resolves collapses to one line over `duration-base`.
- A list changes in place. A row that leaves folds shut over `duration-base` and the rows below close up; a row that comes back opens where it was (`Fold`). Never cut a row out or drop one in.
- Respect `prefers-reduced-motion`: loops stop, each avatar holds the still pose of its state, and a scene holds one still frame.

### Timing

Every screen changes in the same order: what leaves goes first, what stays travels to its new place, and what is new arrives once there is room for it.

| Move | Time | Ease | How |
| --- | --- | --- | --- |
| Leave | `duration-base`, 200 ms | `ease-out` | It fades where it stands. It never travels, unless it folds back into the thing it came from. |
| Travel | `duration-travel`, 600 ms | `ease-in-out` | One thing goes from its old place and size to its new ones: a card growing into its page, an agent on its way to a ticket. |
| Arrive | `duration-arrive`, 500 ms | `ease-out` | It fades in over an 8px rise, starting 220 ms after the change, with 45 ms between one piece and the next. |
| Open a menu | `duration-base`, and `duration-quick` to close | `ease-out` | The pressed button grows into the menu and shrinks back into itself (`Popover`). |
| Sprout | `duration-arrive`, 500 ms | `ease-out` | A message in a chat grows from nothing out of its own bottom corner, on the side of who says it, while the ones above slide up at the same pace. A reaction does it from the edge of its bubble. |
| Open on the spot | `duration-slow`, 320 ms | `ease-in-out` | A panel, a sheet or a tray that opens where it is and goes nowhere. |
| Answer the hand | `duration-instant` and `duration-quick` | `ease-out` | Press, hover and selection. |

- Only agents and ink overshoot. A card, a panel and a line of text stop exactly where they are going.
- Nothing waits for a move to end. A press during one takes the screen to where it was going, and the next change starts from there. Ink does not even jump: it goes on from where it is, as fast as it is going.
- `ease-in` is for what falls into ink, and nothing else.

### Scenes

A moment that is a motion graphic (principle 15) is a `Scene`: a first run, an arrival, an empty workspace coming to life, a hero, the film.

- **Kinetic type.** Words rise through their own mask, one after another, and leave the same way, upward (`Kinetic`). A line is replaced in place: the old one leaves as the new one arrives. Set it large, in Geist 500, the one place a headline is bold, and let small mono labels and a `Count` do the commentary.
- **Liquid.** Things melt into drops, drops flow, stretch as they speed up, join where they touch and divide again (`Liquid`, `Drop`). Ink pours along a line, a drop running ahead of the thread it leaves (`Pour`). A wave of ink rises to wipe between two scenes (`ink-wave`). Liquid is one ink and never a colour: a drop takes a colour only as it becomes an agent.
- **A film is drawn by hand.** When shapes turn into other shapes, a folder into a drop, a drop into someone, the scene is a `Film`: one function that draws any moment of it with the engine in `@cela/design/film`. The first run is one, `firstRun`, and [FILM.md](./FILM.md) shows how to draw another.
- **Ink has weight.** A drop gathers before it leaps, rings where it is hit and settles. It grows by what falls into it, so nothing that goes in is lost.
- **Lists.** A list that arrives with a step comes row by row, 0.08 s apart: each row's mark swells (`enter="swell"`), its name rises through its mask (`Kinetic`), the rest fades in, and the add row comes last.
- **Lines and numbers.** A line draws itself from where it starts (`enter="draw"`), and a number counts up in tabular mono (`Count`).
- **A scene is a clock, and a cue is one move on it.** Every cue says when it comes in and when it leaves, in seconds (`at`, `for`, `out`, `outFor`). Nothing is timed against anything else, so one move can change without the rest drifting.
- **Three clocks.** `once`: the browser plays it and it holds its last frame; this is how a first run ships. `loop`: it plays again and again, for a hero or a canvas. `frame`: the host says what time it is, so the same scene is a still, a scrubber, or a film: a Remotion composition sets `--ink-now` to `frame / fps` on the scene (`Clock.frame`) and renders it frame by frame.
- **It ends as the interface.** The last frame of a scene is the real screen: the first run ends as the Chief of Staff over its one button. The next scene starts from the shape this one ended on. The button is pressable the moment it is drawn, and until then a scene keeps its own pace: a click or a key never speeds it up.
- **One scene at a time**, at most a few seconds before the first thing the person can press, and never over work in progress.
- With `prefers-reduced-motion` a scene holds its `still` frame, or its last.

```vue
<Scene clock="once" :length="8" :still="8">
  <Kinetic text="Folders in," :at="0.4" :out="3" />
  <Liquid>
    <Drop v-for="(folder, index) in folders" :key="folder.name" :from="[folder.x, folder.y]" :x="500" :y="150" :at="2.5 + 0.06 * index" />
  </Liquid>
  <Cue :at="7"><AgentAvatar name="Chief of Staff" rank="chief" :size="64" /></Cue>
</Scene>
```

Outside Vue the same scene is classes and custom properties: `ink-scene`, `ink-cue` with `--at` and `--out`, `ink-rise`, `ink-open`, `ink-draw`, `ink-count`, and `ink-arrive` with `--ink-order` for what arrives one piece after another. They live in `css/motion.css`, which `@cela/design/css` already includes. The ink is drawn by `@cela/design/film`, which needs no Vue either.

### Live ink

A scene is made in advance and plays at its own pace. Live ink is the same liquid with no script: it answers a press, turns round half way when the person changes their mind, and flows from one screen to the next. A `Flow` goes around the page, a `Blot` is one piece of ink on it, and `Space.flow` makes a change that the ink follows.

- **It is for giving and getting.** What the person gives an agent falls into it, and what the agent makes pours out of it: a file, a folder, a teammate, a week of dinners. A button, a menu or a tab is never ink.
- **Everything has a home.** A blot comes out of the one it belongs to (`from`) and falls back into it. The home grows by what falls in and sinks as it pours, so the ink adds up.
- **The agent watches.** An `AgentAvatar` in a `Blot` is ink too: things join its body, and its eyes follow what falls, what pours and what moves.
- **It is ink only while it moves.** At rest a blot is an ordinary part of the page, with nothing running. It melts into the sheet when it has to move and is handed back when it has settled.
- With `prefers-reduced-motion` everything is where it goes at once.

```vue
<Flow>
  <button v-for="file in files" :key="file.id" type="button" @click="give(file)">
    <Blot v-if="!given.has(file.id)" :id="file.id" from="chief" />
    {{ file.name }}
  </button>
  <Blot id="chief"><AgentAvatar name="Chief of Staff" rank="chief" :size="64 + 4 * given.size" /></Blot>
</Flow>
```

```ts
const give = ({ id }: File): Promise<void> => Space.flow(() => { given.value.add(id); });
```

## Continuity

Sidecar is one space (principle 16): the person never loses their place, because everything on screen came from something they saw and goes back into it.

- **Origin.** What opens grows out of what was pressed: a card opens into its editor, a row into its thread. Nothing appears in the middle of the window.
- **Context stays.** What the person was looking at stays in view and readable. It may fold or move aside, but it never dims or hides behind a scrim.
- **One of each.** Opening something never adds a second copy of a control: one prompt to the Chief of Staff, one main button, one way back.
- **The way back is the way in.** Closing plays the opening backwards and lands the person where they started, with focus on what they pressed.
- **Three depths.** Every project, one project, one thing in it: a ticket, a page, a thread. Each opens out of the one before, and Esc steps back out the same way, one depth at a time.
- **One prompt.** It stays at the foot of the window at every depth, and only who hears it changes: its face and its words turn to whoever the person is looking at, and ⌘K turns them to the Chief of Staff. What it needs, such as commands, an ask or a file, rises out of its top edge as a tray and folds back into it (`Composer` with `#start` and `#tray`).
- **Where it ends.** A real interruption may be a modal, because stopping the person is the point: confirming the delete of a domain and its teams. The test is whether the person is going deeper into something or being stopped.

There are five ways to get from one screen to the next. `Space` draws the first three, and the fourth when there is a `Flow` around the page:

| Move | What it is for | How |
| --- | --- | --- |
| Grow and fold | A thing opens into its detail: a project into its board, a card into its ticket | Its box travels to its new place and size, corners and fill with it. What was inside leaves, and the detail arrives in the room it made. |
| Zoom | A whole screen that is one thing among others on the next: a project and its row in the list of projects | Its picture gets smaller until it is the row, and comes back out of it over the list. |
| Carry | Whatever is on both screens: a title, an agent, a tag | It travels whole. It is never faded out in one place and in at another. |
| Flow | What is given to an agent, and what comes out of one | Its ink flows to its new place while the boxes travel under it ([Live ink](#live-ink)). |
| Pour | Work turning into agents, in a scene | Ink ([Scenes](#scenes)). |

```vue
<BoardCard v-if="!ticket" :title="title" space="ticket:7" @click="open" />
<article v-else data-space="ticket:7">
  <h1><span data-space="ticket:7:title" data-space-move="carry">{{ title }}</span></h1>
</article>
```

```ts
const open = (): Promise<void> => Space.move(() => { ticket.value = "7"; });
```

What breaks it, and what Ink does instead:

| Breaks it | Ink |
| --- | --- |
| A modal over the work | What was pressed opens into it, in place |
| A new page for a detail | The card grows into the detail in the same window, and folds back into the card |
| A second prompt, such as a palette or a quick ask | The one prompt turns to the Chief of Staff and opens its tray |
| A toast far from its cause | The result shows on the thing it changed |
| A spinner or a blank pane | Content fills in where it will live |
| A hard cut between steps | What carries across moves across, as the first run's drops become the organization |
| A settings window | A rule is edited where it applies |

## Agents and people

- An agent is a face: a flat silhouette with two large eyes cut in `canvas` and `ink` pupils. A person is an outlined monogram. Never give a person eyes or an agent a photo.
- The face sits on an implied sphere. As the head turns, the eyes slide across the silhouette, narrow near its edge and tilt with the curve, and the pupils lead the turn. The fills stay flat; the movement is what makes the shape read as a solid head.
- **The Chief of Staff is the core of every team.** There is one per workspace. It takes the person's requests, hands work to the domain leads, and brings results back for review. It is the only agent drawn as the tile, and it has no colour: a pale `chief` body with `chief-eye` eyes, held in light by a thin `chief-edge`. It is always the first row of the roster, and its face stands for the product on sign-in, hand-off and empty screens.
- **A project has one lead of its own.** It is drawn as the seedling, a low tile with two leaves on top (`rank="project"`), in the main colour of the project's logo, white or black too. Its leaves take the same step toward green from any colour, so a white one has green leaves and a blue one cyan. The colour says which project, and the leaves say who it is, so its body and eyes are the same in every project.
- **An aide is a little one of whoever split it off.** It leaves for one job and goes back when the job is done (`rank="aide"`). It is the sprout, a smaller tile with one leaf, in the colours and with the eyes of the Chief of Staff or of the project's lead, and has no name of its own.
- **A lead is a plant.** The lead of a domain is the plant that does what its job does, a cactus for engineering or an artichoke for security, with wide open eyes and at most one small thing on, such as glasses or a bow tie. The lead of a team has one of 24 plain heads, such as a nut, a bell or a star, with a `flag` planted in it. No two leads of a project look alike. The plant is drawn in shades of its own colour, and the job keeps it: when a lead moves, its name goes along and the plant stays. [FACES.md](./FACES.md) lists the plants, why each one has its job, and how to draw another.
- **Everyone else is plain.** A contributor is one of eleven silhouettes with nothing on, told from the others by its shape and its eyes. There are eleven pairs of eyes, and any silhouette can meet any of them.
- **A domain has one colour.** Everyone in it has the colour of its lead, one of the twelve `agent-*` colours, and no two domains of a project share one. So a colour says where an agent belongs, and shape, eyes and plant say who it is.
- A face is kept. By default its shape and eyes are drawn from the agent's name, so the same agent looks the same in the roster, in a channel and on the board. An app that stores a face passes `shape`, `eyes`, `color` and `wear` wherever it draws that agent.
- The eyes are the largest feature, so the face still reads at 20px. Colour never stands alone: silhouette, eyes and plant differ too.
- State is a short performance. Idle: looks one way and holds, back to you, the other way, a double blink. Working: reads a line in quick steps with a tap on each, holds, snaps back. Thinking: looks up to one side and holds, then the other, leaning into each look. Needs you: two hops, then it faces you inside an `invert` outline and hops again every few seconds. Blocked: slumped, eyes almost shut, a slow glance to each side. Done: one jump with a full spin, a smaller hop, then two arcs. Failed: a quick head shake, then it sags to one side with two crosses on a `danger` body.
- An agent can look at real things. On the hand-off screen the Chief of Staff follows the pointer while it waits for you; elsewhere `follow` can aim an agent at the card it prepared. Use it where one agent is the subject, never across a whole list.
- The cast is defined once, as data. Silhouettes, eyes, colours, plants and each state's motion (head keys, blinks, taps, hops) live in the avatar spec, and every platform reads that one file. Change the character there, never in a component.
- A silhouette, two eyes, a colour, the way it moves and, for a lead, its plant are the whole vocabulary. No gradients, mouths or fur, and nothing worn for decoration: an agent should feel alive without becoming a pet.
- **Alive or asleep.** Presence is its own axis beside state. An agent that is not running is drawn `asleep`: in its own colour, eyes shut, still. It keeps its state underneath, so an asleep agent that needs you still has its `invert` ring, and answering wakes it.
- On the thermal printer and other one-bit displays, avatars are still and in ink (`:animated="false"` with `mono`); each state has a still pose that can be told apart in one bit.
- Pair the avatar with a state pill wherever the state matters for a decision. The avatar alone is for peripheral glances (roster, board).

## Surfaces

- **Sidecar (desktop):** a window frame of ten things around the work. `TitleBar` on top (Back, project, search, run, the Chief of Staff with the one count). A `Rail` on the left for the views (Org, Board, Terminal) and one on the right for Artifacts. `StatusBar` below with usage. Inside it: the org as `TeamRow`s on `surface`, and the conversation or channel beside it.
- **One window:** projects, one project, one thing in it, with one prompt at the foot ([Continuity](#continuity)). A ticket or a thread grows out of its card and folds back into it. Pressing Artifacts puts the conversation and its artifact side by side.
- **Assistant (phone and desktop):** the Chief of Staff is the one agent the person talks to. What needs them is a short queue of ask and question cards, the first one open, the rest folded to a row; answering one opens the next.
- **Desk display:** the brief and the count of what needs you at `display` size on `canvas`, nothing else. Dark theme by default.
- **Thermal printer:** the brief's print variant is forced to the light theme with its own pure black on white, so the paper stays bare, 384px wide (58mm paper), dashed `ink` rules between sections, no greys.

## Iconography

- **An icon is a word written on a fill.** It appears only where it replaces a word: in the frame, as a tool's kind, as the mark in a tag. A button whose label already says it has no icon, and an icon always has a name, spoken or written beside it.
- **Icons are Ink's own, drawn on demand.** One is drawn when a screen needs it and never ahead of time, so the set holds only what is in use. There is no icon library behind it.
- **A line, never a fill.** Every icon is one path in `currentColor` on a 16px grid: a 1.25px stroke (1.5px from 24px), round caps and joins, an 11px live area with 2.5px clear on every side, and points on half pixels. Fills belong to controls and to agents.
- **Round, not pointy.** A closed shape has round corners: radius 2 on an outline, 1.5 when it is narrower than 9px, and small parts are circles. A slanted corner takes a radius-1 arc. Open strokes end in their round caps.
- **The glyph people already know.** A magnifier is search and a chevron is a direction. Invent a shape only for a thing that is Ink's own.
- **A project can have its own.** An icon drawn for one thing alone, such as a project's face, follows the same rules and never joins the set: `Icon` takes its path where it takes a name. With `draws` it draws itself in, once, as it is made.
- **Quiet and still.** One colour, the text's. No dot or badge on an icon: a count is a number beside it. An icon never moves and never looks alive, and it is never an emoji.
- Storybook shows the whole set under Foundations, Icons, each under the name that `Icon` and every `icon` prop take.
- [ICONS.md](./ICONS.md) says how to add one, and gives the Ink name for each Lucide icon Sidecar used. The `ink-icons` skill in `.claude/skills` walks an agent through drawing and checking one.

## Identity

- The Chief of Staff's face stands for the product: on sign-in, on hand-off, on an empty screen and in the title bar. There is no separate mark.
- There is no drawn wordmark. Set the product name in Geist 500 at the size the layout needs, with letter-spacing -0.02em.

## Components

Each one has a page in Storybook and a how-to in [COMPONENTS.md](./COMPONENTS.md).

**Actions**. You press them, so they are pills.

- `Button`: A verb that does one thing. It is a pill, because a pill is what you press.
- `IconButton`: A round control that carries one icon. Use it where the icon is known at a glance and a word would crowd the row.
- `Chip`: A small pill you press to switch or filter: the project, a team, "Needs you".
- `Tag`: A named thing inside a sentence. An id never shows on screen: its tag shows the name, and pressing it opens the thing.

**Status**. You read them, so they are rectangles, except the avatar.

- `StatePill`: The fixed vocabulary of agent state as a small label: Needs you, Failed, Working, Thinking, Blocked, Done, Idle.
- `StateMark`: A state as one mark at the end of a row, without its word, in a fixed column so the marks line up.
- `Badge`: A small rectangle you read and never press: where a ticket stands, what a check found, what an action will do.
- `AgentAvatar`: An agent's face: a flat coloured silhouette with two large eyes that sit on an implied sphere, so the agent turns its head, taps, hops and slumps while the interface around it stays flat.

**The curtain**. What an agent's work looks like: one line while it runs, one line when it lands, one card when it needs you.

- `StatusLine`: What an agent is doing right now, in one line that changes in place.
- `Trace`: Finished work, or a message between agents, folded to one line. Pressing it opens the detail.
- `AskCard`: The one thing that needs you, with the real verb on the button.
- `QuestionCard`: An open choice from an agent, as lettered options with a reason each.

**Frame**. The window around the work.

- `TitleBar`: The top edge of the window: where you are, find anything, run, and the one count of what needs you.
- `Rail`: One side edge of the window, as a column of icon buttons.
- `StatusBar`: The bottom edge of the window. It holds the usage meter, and the More menu at its left edge.

**Input**

- `Composer`: The one text box where a person asks, answers or hands work over. Enter sends, Shift+Enter adds a line.
- `RuleEditor`: The rules somebody works by, as a card you type in: one line for each rule, with undo and redo.
- `TextField`: One line of text with a label above it and one line of help or error below.
- `Select`: A choice of one from a short list, with the same label, hint and error as `TextField`.
- `Switch`: A setting that is on or off and takes effect at once.

**Navigation**

- `Tabs`: Views of the same thing, one visible at a time.
- `Steps`: Where you are in a fixed sequence: a wizard, a running job, or the stages of a ticket.

**Overlays**. The only layers that take `shadow-float`.

- `Popover`: A panel that grows out of the control that opens it, or stands beside one or at a point, stays inside the window, and closes on Escape or a click outside.
- `Menu`: A button that opens a short list of actions.
- `MenuList`, `MenuItem`, `MenuLabel`, `MenuSeparator` and `MenuField`: The parts of every menu, for one that holds more than `Menu`'s list: groups, checks, a second line, a filter.
- `Tooltip`: A one-line hint that appears when the person hovers or focuses a control.
- `Toast`: A short confirmation of what just happened, with a way back.

**Motion**. `Fold`, `Flow` and `Blot` belong to the working interface, and so does `Space`, whose two functions change it; the rest are scenes, for the moments that are motion graphics.

- `Fold`: A row that folds shut in place and opens again, so a list changes without a jump.
- `Flow`: The sheet of live ink over a page, which answers every press and flows between screens.
- `Blot`: One piece of that ink: a drop, a drawing or an agent, with the one it comes out of.
- `Scene`: One motion graphic with its own clock: played once, looped, or set frame by frame.
- `Film`: A scene drawn by hand, where one shape turns into another, over the screen it ends as.
- `Cue`: One thing that comes in at a time on the scene's clock and leaves at another.
- `Kinetic`: Type whose words, or lines, rise through a mask and leave upward.
- `Liquid`: The surface on which drops join where they touch and pull apart.
- `Drop`: One drop of ink that wells up, flows to a place and flows back.
- `Pour`: Ink that runs along a line and lands as a drop.
- `Count`: A number that counts up in tabular mono.

**Sidecar, the team**

- `TeamRow`: A team in the sidebar: its name and its lead's face. A second line appears only when something is off.
- `RosterRow`: One agent in the sidebar roster: avatar, name, one line of activity, and an inverted count when items wait on the person.
- `OrgTree`: The whole team in one view: the Chief of Staff on top, one lead per domain under it, and each lead's contributors below. Or every project, with its lead and the leads of its domains.
- `ChannelHeader`: The top of a channel: what it is, who is in it, and the few actions that apply to the whole channel.
- `AgentCard`: One agent's profile: who it is, what it is doing now, a few facts, and what you can do with it.
- `Message`: One entry in a channel's timeline: an agent's message, a person's message, or a system event.
- `Bubble`: One message in a chat between a person and an agent, in the colour of who says it, with its reactions on the corner.
- `Quote`: Words someone said before, over what is said about them now: a thin line on the left and quieter text.
- `Reaction`: One emoji under a message, with how many put it there and who.
- `BoardCard`: A ticket on the board: its title, its team, and the one line that says where it stands.

**Sidecar, the work**

- `ToolCall`: One thing an agent did with a tool: what kind, on what, how it went and how long it took.
- `Timeline`: What happened on a task, in order: a time, who, what, and how each step stands.
- `TerminalBlock`: A command an agent ran and what came back: the command, its exit status, how long it took, and the tail of the output.
- `FileList`: The files an agent changed, with what happened to each and how much.
- `DiffBlock`: What an agent changed in one file: line numbers, a + or - sign and a row tint, in Geist Mono.
- `Table`: Rows compared on the same points, with hairlines between rows, grey column names and a label column in weight 500.
- `LineChart`: One thing that fills up over time, such as how much of a limit is used, drawn small under its name.

**Assistant**

- `ReviewQueue`: The home screen of the assistant: how many decisions are waiting, then one review card for each, or the Chief of Staff with nothing to ask.
- `ReviewCard`: One decision prepared by an agent, built to be approved, edited or rejected in about ten seconds.
- `ApprovalBar`: The decision for whatever is open, docked at the bottom of the view: what will happen, then Reject, Edit and Approve.
- `BriefCard`: The brief: what the assistant prepared and what it needs from you, as short labelled lists for a screen, the desk display or a thermal printer.
- `BrowserHandoff`: The waiting screen while the person finishes something only they can do, such as signing in, approving a login on their phone or solving a check, in another window.

How they fit:

- **While work runs:** one `StatusLine`. **When it lands:** one `Trace`. **On a press:** the detail, with `ToolCall`, `TerminalBlock`, `FileList` and `DiffBlock`.
- **When the person is needed:** a yes or no is an `AskCard`, a choice is a `QuestionCard`, and a draft to read is a `ReviewCard`. The title bar counts them; nothing else announces them.
- **To name a thing:** in a sentence, a `Tag`. On a card or a row, its title. Never its id.
- **To show where a ticket stands:** a `Badge` for a word about the ticket, a `StatePill` or an avatar for an agent's state, and the verb on a `BoardCard` when it waits on the person.

Also exported: `Clock` (runs or sets a scene's clock: `Clock.run`, `Clock.at`, `Clock.frame`), `Cues` (a cue's timing as style, its classes, and `Cues.stagger`), `Space` (`Space.move`, which takes the window from one state to the next, and `Space.flow`, which moves only the ink), the type `Drawing`, `Icon` and `ICONS` (the built-in glyphs), `Agent` (the agent type, its trait types such as `Agent.State` and `Agent.Rank`, and `Agent.LABEL` and `Agent.face`), `useScrollEdge` (whether a scroller has more before its start and past its end), `useSeenOnce` (whether an element has been on screen yet, for what loads only then), `IconName`, `IconPath` and each component's item types.

## Working on the package

| Command | What it does |
|---|---|
| `pnpm story:dev` | Storybook at `http://localhost:6007` |
| `pnpm story:build` | Builds it into `storybook-static` |
| `pnpm typecheck` | `vue-tsc` over every component, story and script |
| `pnpm gen` | Rewrites `css/tokens.css`, `css/tailwind.css` and `swift/CelaDesign/Tokens.gen.swift` from `tokens.json` |
| `pnpm test` | Fails when those generated files are out of date |
| `pnpm format` | Prettier over the package, at 120 columns |

Three rules keep the package and the design system the same thing:

1. **Values come from `tokens.json`.** Edit it and run `pnpm gen`. Never edit a generated file.
2. **A look lives where it is used.** A class only one component uses sits in that component's scoped style. A class several components share, or that an app puts on its own markup (Sidecar does with `ink-menu__*`, `ink-composer`, `ink-pane` and others), stays in `css/ink.css`. Motion scenes keep their classes in `css/motion.css`. Change a look in Ink first, then carry it to whichever of the two holds it here.
3. **A component stamps Ink's class names.** It never draws a look of its own beside them. `utils/ink-avatar.js` is Ink's avatar runtime, copied from Ink.

A new component earns its place by a principle. If it adds an outline, a second accent, a count of its own or an id on screen, it is the wrong component.

**Swift.** `CelaDesign` gives a SwiftUI app the same tokens as `Palette`, `Space`, `Radius`, `Size`, `Motion` and `Typo`, with every colour switching between light and dark on its own. The app bundles Geist and Geist Mono.

```swift
.package(path: "../../node_modules/@cela/design")
```

## Storybook

`.github/workflows/storybook.yml` publishes Storybook to Cloudflare as the Worker named in `wrangler.json`, open to anyone. A push to `main` goes to `https://design.madong.me`, the custom domain in `wrangler.json`, and to `https://cela-design-storybook.<subdomain>.workers.dev`. A pull request gets a Preview of its newest commit at `https://<commit>.design.madong.me`, where `<commit>` is the hash's first 7 characters, from the [Preview workflow of `@cela/hub`](https://github.com/cela-sage/hub#pull-request-previews). The link is in one comment that changes with every push, each push deletes the previous commit's Preview, and closing the pull request deletes the last one. The custom domain sets `previews_enabled`, so a Preview answers at a subdomain of it, and `preview_urls: false` keeps Previews off `workers.dev`.

To set it up on a new account, create a Cloudflare API token with the permissions *Account, Workers Scripts, Edit* and *Zone, Workers Routes, Edit* on the custom domain's zone, which must be in the same account. With it in the shell as `CLOUDFLARE_API_TOKEN`, `pnpm exec hub secrets` adds it to the repository's secrets, then run the *Storybook* workflow on `main`.

Wrangler is pinned to an exact version in `package.json`, because Worker Previews are in open beta.

## Licence

The code is MIT, as [LICENSE](./LICENSE) says. The agents' faces, the characters Chief of Staff and Sprout, and Sidecar's name and logo are all rights reserved, and [BRAND.md](./BRAND.md) says what you can do with them.

## Coming from 0.1

0.1 is not carried forward. An app that is not ready pins its last commit: `github:cela-sage/design#ac7c7d3`.

| 0.1 | 1.0 |
|---|---|
| `canvas` `raised` `sunken` | `canvas` `surface` `surface-raised` |
| `fg` `muted` `subtle` | `ink` `ink-secondary` `ink-tertiary` |
| `border` `border-strong` | `line` `line-strong` |
| `primary` and `primary-content` | `invert` and `on-invert` |
| `error`, `success` | `danger`, `success` |
| `secondary` `accent` `warning` `info` and every `-soft` | Gone. Ink has one inversion and no tints |
| `typo-*` classes | `ink-text-*` classes and `ink-label` |
| `Button` with `outline` and `link` | `Button` with `primary`, `secondary`, `ghost`, `danger` |
| `IconButton`, `Chip`, `Badge`, `Toast` | The same names, with Ink's props |
| `TextInput`, `Textarea` | `TextField`, and `Composer` for a message |
| `Segmented` | `Tabs` |
| `Popover`, `ContextMenu`, `MenuItem` | `Menu` |
| `data-tip` and the tooltip install | `Tooltip` |
| `Kbd` | The `kbd` prop on `Button`, `Menu` items and `Tooltip` |
| Icons from `@lucide/vue` | Ink's own icons, through `icon` props and `Icon`. [ICONS.md](./ICONS.md) maps every name |
| `Avatar` | `AgentAvatar` for an agent. A person is drawn by `Message` |
| `FieldMessage` | The `hint` and `error` of `TextField` and `Select` |
| `StateMessage` | Gone, with no replacement in Ink |
| `Surface`, `Island` and every `glass` | Gone. A panel is a `surface` fill, and nothing is glass |
| `Canvas`, `CanvasItem`, `CanvasSelection` | Gone, with no replacement in Ink |
| `v-press` and the other directives, `Feel`, `CelaDesign.install` | Gone. Ink's motion is in its stylesheet, and there is nothing to install |
| `ThemeToggle` | Set `data-theme` yourself |
| `.design-sync` | Gone. Designs come from the Ink design system itself |
