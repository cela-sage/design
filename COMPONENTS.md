# Components

How to use each component: when it is the right one, what you provide, and the rule that goes with it.
The guidance is Ink's own, from the design system. Storybook has a page for each with every prop documented.

**Reading the API lines.** A prop marked `*` is required. `v-model` and `v-model:open` are two-way. `@name` is an event.
`#default` is the slot between the tags. `class`, `@click` and other attributes land on the component's root element,
or on the control itself for `TextField`, `Select` and `Switch`. An agent is passed as `{ name, rank?, state?, shape?, eyes?, color? }`.

## Actions

You press them, so they are pills.

### Button

A verb that does one thing. It is a pill, because a pill is what you press.

- **primary** (`invert` fill): once per view, for the action the screen is for. Merge it, Sign off, Continue.
- **secondary** (raised grey fill, no outline): the safe alternative, such as Edit or Resume.
- **ghost** (words only): the way out, such as Look first, Not now or Cancel.
- **danger** (`danger` words on the raised fill): only for what cannot be undone, and the label names what is lost ("Delete agent"). Never fill a button red.
- Use the real verb. "Merge it" beats "Approve"; "Sign off" beats "OK".
- Add `kbd` when a shortcut exists (`↵`, `E`, `esc`). The primary action of a card takes `↵`.
- Sizes: `sm` (28px) in dense rows, `md` (32px) by default, `lg` (40px) on sign-in and the phone.
- Inside a raised card the secondary fill steps down to `surface` by itself, so two raised layers never stack.
- The default slot is the label. `@click` and any other button attribute pass through.
- Don't put two primaries in one view, and don't draw an outline to make a button look like one.

Props: `kbd`, `size`, `variant` · Slots: `#default`

### IconButton

A round control that carries one icon. Use it where the icon is known at a glance and a word would crowd the row.

- `label` is required: it is the spoken name and the tooltip. Write it as the action or the place: "Close", "Artifacts".
- `current` marks where you are (a view in the rail). `pressed` marks a switch that is on (the artifact viewer is open). Both fill the circle with the raised grey.
- 32px by default, `size="sm"` for 28px in headers and panels.
- Keep icon buttons to places where they repeat on every screen. A rare action gets a word, in a `Button` or a menu.
- Don't add a count inside the circle. A count sits beside it, as the `Rail` does.
- Leave `pressed` out for a plain button: only a toggle announces a pressed state.

Props: `current`, `icon`, `label*`, `pressed`, `size` · Slots: `#default`

### Chip

A small pill you press to switch or filter: the project, a team, "Needs you".

- `label` says what it sets and `value` says what it is set to: "Team All". The value is `ink`; the label is quieter.
- `caret` when pressing opens a list. `pressed` (true or false) when it is a filter that turns on and off.
- `dot` marks the project chip until the project has a face of its own, which goes in `#lead` in the dot's place, the same picture or icon the project shows everywhere else. `icon` with `mono` is for a command to run.
- A chip never shows a bare number. A count always has its word beside it: "Needs you 4".
- Use `Badge` for something you only read, and `Tag` for a named thing inside a sentence.

Props: `caret`, `dot`, `icon`, `label`, `mono`, `pressed`, `value` · Slots: `#default`, `#lead`

### Tag

A named thing inside a sentence. An id never shows on screen: its tag shows the name, and pressing it opens the thing.

- Six kinds: `agent`, `channel`, `ticket`, `page` (an artifact), `file` and `commit`. Each has its own small mark, so the kind reads before the words.
- The label is the thing's name as a person would say it: a ticket's title, a commit's subject line, a file's name and line. Never a slug, a hash, a key or a number.
- When an agent writes an id into a message, the app swaps it for a tag before it is shown.
- `agent` takes the agent's `name`, `rank` and face in `agent`, and draws the same face as everywhere else.
- Pass `href` or listen to `@click`. A tag that opens nothing should be plain words.
- `asleep` shuts the face's eyes while the agent isn't running, as everywhere else its face shows.
- `gone` draws a removed agent: its name in `ink-secondary` and its face asleep, since its name still names what it did.
- It takes the size of the words around it and sits on their baseline, so it reads as part of the sentence.
- Cut a long name at a word with an ellipsis before it reaches the tag, so the tag is as wide as its words. The tag still cuts at its line's width as a last resort. Give the full name in `title`.

- `removable` makes a tag name a pick that can be taken back, such as a file attached to a card's reply: a press still opens what it names, and a remove at its end emits `remove`. `removeLabel` names the remove for a screen reader: "Remove plan.png". Removable tags take a line of their own above an input, never a place inside it.

Props: `agent`, `asleep`, `gone`, `href`, `kind`, `removable`, `removeLabel` · Events: `@remove` · Slots: `#default`

## Status

You read them, so they are rectangles, except the avatar.

### StatePill

The fixed vocabulary of agent state as a small label: Needs you, Failed, Working, Thinking, Blocked, Done, Idle.

- It is something you read, so it is a rectangle with a quiet fill, not a pill and not an outline.
- `needs` is the only inverted one. It is how the person finds what is waiting on them, so never use it for anything else.
- Working and Thinking are the live states: pass the agent's `color` and the dot takes that colour, with a tint of it behind the word. Working's dot pulses and ripples, because a tool is running; Thinking's only pulses, because it is reading, reasoning or writing with no tool open. Every other pill is plain, with one coloured mark: Blocked a hollow `caution` dot, Done a `success` check that turns grey once `seen`, Failed an x in `danger`.
- Failed means the connection was lost: a technical error, never a judgement on the work.
- Fill the default slot only to show a past result in the same style, such as "Approved" or "Rejected". Don't invent new states.
- Where an `AgentAvatar` is on screen, its motion already says the state. Add the pill only where the state decides something and no face is near.

Props: `color`, `seen`, `state` · Slots: `#default`

### StateMark

A state as one mark at the end of a row, without its word, in a fixed 12px column so the marks of a list line up.

- A row shows one mark. When a row has more than one thing to say, show the first of: Needs you, Failed, Working, Thinking, Unread, Blocked, Done. Idle shows nothing.
- Needs you is a ringed dot in `invert`, Failed an x in `danger`, Working a pulsing dot that ripples, Thinking a pulsing dot and Unread a still dot, all three in the agent's `color`, Blocked a hollow `caution` dot, and Done a `success` check that turns grey once `seen`.
- `unread` is a flag on a thread, not a state: pass the colour of whoever wrote last.
- The row carries the rest of the meaning with its name: set it in 500 for Needs you, Failed and Unread, and dim it to `ink-secondary` for Blocked, Done and Idle. Never raise the row for a state, because the raised fill already means hovered or selected.
- The mark has its word as its accessible name. Pass `label` to say more, such as "Working: its own turn".
- `Agent.colorOf(agent)` gives the colour an agent's face is drawn in, so the mark matches the face beside it.

Props: `color`, `label`, `seen`, `state`

### Badge

A small rectangle you read and never press: where a ticket stands, what a check found, what an action will do.

- It is a rectangle on purpose. Pills are pressed; rectangles are read. Don't give a badge a hover or a click.
- One or two words in sentence case: "Draft", "QA passed", "Push".
- On an `AskCard` it names the risk of the action: Push, Delete, Spend.
- An agent's state is not a badge. Use `StatePill` for Idle, Working, Needs you and the rest.
- Don't colour it. If it must be told apart, change the word.
- `needs` is the one badge that holds a number: how many things wait on the person, as a white circle, the same one in a tab, a row, a menu and the brief. A number that only counts is plain grey text beside its word.

Props: `needs` · Slots: `#default`

### AgentAvatar

An agent's face: a flat coloured silhouette with two large eyes that sit on an implied sphere, so the agent turns its head, taps, hops and slumps while the interface around it stays flat.

- **One element, every framework.** The avatar is the `<ink-avatar>` custom element, and `AgentAvatar` is a thin Vue wrapper around it. The wrapper loads the element on the client, so it is safe in a server render, and its props match the element's attributes. `element.play('nod' | 'hop' | 'shake' | 'spin')` plays a one-shot gesture.
- **The character is data.** Shapes, eyes, colours, the rig and every state's motion live in the spec inside `utils/ink-avatar.js`, which is copied from the Ink design system. Tune motion in Ink, never in component code; `window.InkAvatar.use(spec)` swaps the spec at run time.
- **A face is a silhouette, a pair of eyes, a colour and, for a lead, its plant.** A domain's lead is its plant, which brings its own head. There are eleven silhouettes for contributors (hex, shield, drop, pill, clover, ball, egg, bean, triangle, loaf, pebble), 24 plain heads for the leads of teams (FACES.md lists them), eleven pairs of eyes (round, tall, square, half, band, bead, one, odd, keen, kind, specs) and twelve colours. What is not passed is drawn from the agent's `name`, so the same name gives the same face in every component.
- **Everyone in a domain has the same `color`.** Store the domain's colour and pass it with every agent in it, and give no two domains the same one.
- **`color` also takes a logo's colour**, as six hex digits: `color="#76b900"`. It stays the same in both themes, and so do the eyes on it, dark with a pale pupil. Only a colour too dark for the eyes, or too pale for a light ground, is moved just into sight. `Agent.body(color)` gives the colour as it is drawn, and `Agent.hue(color)` the one for the marks beside the face, such as a bubble or a tick, which goes darker on a light ground so that a pale logo's marks show there too. It is for the lead of a project and its aides, so everyone else keeps to the twelve.
- **`wear` is what grows for a lead's job:** the name of a plant in Ink's set (`cactus`, `tulip`, `sunflower`), `flag` for the lead of a team, or a drawing of your own as markup. Give a plant `round` or `tall` eyes. It takes the agent's colour and shades of it by itself. [FACES.md](./FACES.md) lists the plants, how to choose one and the rules a drawing follows. It stands up to 7 units above the box, so leave a lead's face the room.
- **Rank.** `chief` is the Chief of Staff: the only agent drawn as the tile, with no colour: it is pale in both themes, in the `chief` tokens. `mono` still prints it in `ink`. `project` is the lead of a project, and the only agent drawn as the seedling: a low tile with two leaves on top, in the main colour of the project's logo. `aide` is a helper that one of them splits off for one job, and the only agent drawn as the sprout: a smaller low tile with one leaf. It is pale by itself, and wears a project's `color` where its lead does. The leaves are one flat fill, a fixed step from the body's colour toward green (`InkAvatar.leaf(color)`), or `chief-edge` on the pale aide of the Chief of Staff, and stand up to 5 units above the box, so leave both the room a hop needs. `lead` is the `head`, low and rounded so that what it wears has room, and `member` is any of the other eleven.
- **Flat fills, depth from motion.** No gradients, highlights or shadows. The eyes slide across the silhouette, narrow near its edge and tilt with the curve; the body leans, squashes and stretches from its base.
- **State is a short performance**, pose to pose with holds, readable without colour:
  - idle: looks one way and holds, back to you, the other way, a double blink; breathes
  - working: reads a line in quick steps with a small tap on each, holds at the end, snaps back
  - thinking: looks up to one side and holds, blinks, then the other side; leans into each look
  - needs: two hops, then faces you and waits inside an `invert` outline; hops again every few seconds until answered
  - blocked: slumped, eyes almost shut, a slow glance to each side
  - done: one jump with a full spin in the air, a smaller second hop, then two arcs
  - error: a quick head shake, then it sags to one side; two crosses on a `danger` body
- **Gaze can point at real things.** `follow="pointer"` makes the head follow the cursor (used by `BrowserHandoff`); a CSS selector aims it at something on screen, such as the card the agent prepared. Use it where the agent is the subject or is waiting on the person, not on every avatar in a list.
- **Gestures are one-shots over any state:** `element.play('nod')`, `'hop'`, `'shake'` or `'spin'`, for a reaction that is not a change of state (a message arrived, a check passed).
- Every hop has weight: it gathers (squash), rises while slowing, falls while speeding up, lands and settles. Never move an avatar at one flat speed.
- Sizes: 20px in cards, 32px in rows and messages, 40px and up where the agent is the subject (hand-off, sign-in, profile, the Chief of Staff at the top of a team). Leave 6px of clear space above an avatar so a hop is not clipped.
- Pass `activity` to show what the agent is doing on hover. Don't print step text under every avatar.
- The accessible label is "name, state". People never use this component; they get an outlined monogram (see `Message`).
- **Asleep is presence, not a state.** Pass `asleep` for an agent that is not running: it keeps its colour, its eyes shut and it holds still. It keeps its state underneath, so an asleep agent that needs you keeps its `invert` ring. Don't fade or recolour an offline face yourself.
- Under `prefers-reduced-motion`, or with `:animated="false"`, each state holds one still pose that still tells the states apart. Use `mono` with `:animated="false"` on the thermal printer and other one-bit displays: the body prints in `ink`.
- Colour never carries meaning alone: it tells agents apart, next to silhouette and eyes, and a live mark (`StatePill`, `StateMark`) may carry the agent's colour to say who is working. Don't add gradients, mouths, limbs or fur, and give no contributor something to wear.

Props: `activity`, `animated`, `asleep`, `color`, `eyes`, `follow`, `mono`, `name`, `rank`, `shape`, `size`, `state`, `wear`

## The curtain

What an agent's work looks like: one line while it runs, one line when it lands, one card when it needs you.

### StatusLine

What an agent is doing right now, in one line that changes in place.

- While an agent works, this line is all the person sees. It replaces the stream of tool calls: each new step rewrites the line instead of adding a row.
- Write it as the agent and a verb in the present: "Nova is planning rate limiting". No counts, no ids, no file lists.
- `agent` is `{ name, role, state }` with its face. The avatar's motion carries the state, so don't add a `StatePill`.
- `quiet` is for something that happened to an agent, not by it: "Pike went offline". It is grey and still.
- `time` is how long it has run while it runs, such as 40 s, 6 min or 1 hr 5 min, with no seconds past the first minute so the line does not tick, then a clock time.
- When the work finishes, the line gives way to one `Trace`.

Props: `agent`, `quiet`, `time` · Slots: `#default`

### Trace

Finished work, or a message between agents, folded to one line. Pressing it opens the detail.

- This is the second step of the curtain: a `StatusLine` while it runs, one trace when it is done, the machinery only on a press.
- `summary` is the gist in one line. For work, say what was done in plain counts: "Read 2 files, ran 16 shell commands". For a message, give its first sentence.
- `lead` names who spoke to whom ("Auth to Nova") and `agent` draws the speaker. Leave both out for an agent's own work, which gets a dot.
- Agent-to-agent traffic is always a trace, never a full message. A full `Message` is for words addressed to the person.
- The default slot is the full text, shown in a raised box when open, and `v-model:open` holds whether it is. With no slot it is one row: pass `href`, or listen to `@open`, to open a thread or a panel.
- `replies` and `time` sit at the right. Don't add buttons to a trace.

Props: `agent`, `href`, `lead`, `replies`, `summary*`, `time` · Models: `v-model:open` · Events: `@open` · Slots: `#default`

### AskCard

The one thing that needs you, with the real verb on the button.

- One card asks one thing. `title` is the decision as a question or an instruction; `reason` is one line on why it is safe or why it matters.
- `action` is the verb that will happen ("Merge it", "Route it", "Sign off"), on the view's only primary button, with `↵`. `dismiss` is the way out, "Not now" by default, and an empty string removes it.
- `agent` draws who asks as its face in the kicker. `kicker` says who and where ("Chief of Staff routes", "Jude proposes, in Product"), and it reads "Needs you" when there is no agent.
- `risk` names what the action does that cannot be taken back: Push, Delete, Spend. Leave it out when nothing is at risk.
- `runs` shows the command in plain words, so nothing happens that the person did not read. Never an id.
- `target` names where the press sends the work, after "To", with its agent's face. Pass `targets`, groups of domains, teams and agents, when the person may change it: the target opens a picker with a search and a check on the current one, and `@target` carries the picked id. With no `targets` the target is fixed, as on a lead's card that can go to one seat only.
- `rows` puts several things in one card, each `{ id, title, action, badge?, detail?, target?, sent?, returned?, pressing? }` with its own press, which sends `@row`. With `targets` each row carries its own place, a row with none shows Pick a place and its press stays off, and `@row-target` carries the row and the place. The card's press takes the rows that are left and says how many ("Route all 2", "Do the other 2"). A row with `sent` shows a neutral check and that line in place of its press. A row with `returned` shows Ink's x on `danger` and that line in place of its press, for a row whose press failed and went back to its agent, and it no longer counts in the card's press. A row with `pressing` is one whose press is on its way while the card stays `asked`, and its press breathes as `pressing` below describes.
- `state` is `asked` until the person presses. `pressing` is for the time between a press and its agent's answer: the press named by `pressed`, `action` by default or `dismiss`, keeps its label and breathes with Ink's `ink-breathe`, the pulse Sidecar draws for work in progress, and carries `aria-busy`. It stays focused, so a keyboard press keeps its place, while every other press on the card, target pickers included, is off, and the card sends no event until it settles on `sent` or `failed`. Under reduced motion the breathe stops and the press holds at a static tint. A pressing card that still has `error` is a retry of a failed one, so it keeps its `ErrorLine` and its press keeps reading `retry`. `sent` turns the card into one line with a neutral check, the `sent` text or the `#sent` slot for where it went, `when`, and `open` with `href` or `@open` to follow it. `failed` keeps the card open with `error` on its `ErrorLine` at the foot and the press reading `retry`, "Try again" by default, so nothing is lost. `replaced` is for a card a later card of the same ask has replaced before anyone pressed it: one quiet line on an outlined frame with no press, the `replaced` text, "Replaced by the card below" by default, and `when`. `returned` is for a card whose press failed and whose failure went back to its agent, so the card waits on the agent and has no press: one quiet line like `sent`, with Ink's x on `danger`, `error` as its text and `when`. A replaced or returned card with `rows` keeps, under its line, only the rows that have `sent` or `returned`, each with its line, so what was pressed stays on record and the rest goes.
- `earlier` is the time an earlier version of this ask was already sent. The card then draws "An earlier version was sent" (`earlierLabel`) and that time above its press, so the person knows a press sends again.
- The default slot is the evidence: a before and after, a diff, a picture, a handover. Show what changed, not a description of it.
- `danger` turns the action into the danger button, for a delete.
- Agents raise an ask only for a push, a delete, a spend, a handover or a real choice. Anything that can be undone, they do and report in a `Trace`. A choice between ways forward is a `QuestionCard`.
- It is the lighter sibling of `ReviewCard`. Use the review card when the person must read a draft before deciding.
- `@action` and `@dismiss` say which button was pressed. The card shows the key cap and the app binds the key, so pass `kbd=""` where no key is bound.

Props: `action*`, `agent`, `danger`, `dismiss`, `earlier`, `earlierLabel`, `error`, `href`, `kbd`, `kicker`, `open`, `pressed`, `reason`, `replaced`, `retry`, `risk`, `rows`, `runs`, `sent`, `state`, `target`, `targets`, `title*`, `when` · Events: `@action`, `@dismiss`, `@open`, `@row`, `@row-target`, `@target` · Slots: `#default`, `#sent`

### QuestionCard

An open choice from an agent, as lettered options with a reason each.

- Use it when the answer is a choice between ways forward, not a yes or no. A yes or no is an `AskCard`.
- `question` is one sentence. Each option is `{ label, reason }`: a short verb phrase, and one line on what follows from it.
- Two to four options. The last row, "Something else", is always there and opens the composer, so the person is never boxed in.
- The letters are the shortcuts: A, B, C. `@pick` carries the option's index, or `'other'`. The app binds the letter keys.
- `agent` draws who is asking, hopping in its needs-you state. `kicker` says who and where: "Auth asks, in the thread on sign-in".
- `footer` says once what the answer does: "Your answer wakes Auth."
- Answer in place. The card must not send the person somewhere else to reply.
- `state` is `asked`, `pressing` between a pick and its agent's answer, `replaced` once a later card of the same ask replaced it, or `returned` once a pick failed and its failure went back to the agent. Each is one quiet line like AskCard's with `when` and no options: `replaced` draws the `replaced` text, and `returned` draws Ink's x on `danger` and `error`. `earlier` is the time an earlier version was already answered, drawn above the options with `earlierLabel`, "An earlier version was sent" by default. A `pressing` card keeps its options: the one named by `pressed`, an index or `'other'` as `@pick` sent it, holds its picked fill and breathes like AskCard's press with `aria-busy`, the other options are off, and no pick is sent until the card settles.

- `error` says a pick did not land, as AskCard's does: an `ErrorLine` at the card's foot, and the options stay so nothing is lost.

Props: `agent`, `earlier`, `earlierLabel`, `error`, `footer`, `kicker`, `options*`, `other`, `pressed`, `question*`, `replaced`, `state`, `when` · Events: `@pick`

### QuestionOption

One lettered row of a choice, the row QuestionCard draws its options with: the letter, the label and a line of reason.

- Use it for an option list that lives in a frame of its own, such as several questions under one head or a notice card's choices. A choice that is the whole card is a `QuestionCard`.
- `pressed` marks a picked row, for a list where any can be picked, and `disabled` holds every row while the answer is on its way. `reasonIcon` puts a small icon before the reason, such as a fingerprint for an option that takes Touch ID.
- With a default slot the row is a label that holds a typed answer, the input and its Send, in place of the last row; `pressed` then marks the typed answer as the pick.

Props: `disabled`, `label`, `letter*`, `pressed`, `reason`, `reasonIcon` · Slots: `#default`

## Frame

The window around the work.

### Pane

A lasting area of the window, such as a tree, a conversation, a board, a tool window or a face beside the work.

- It is the class `ink-pane` on the box, never a component, because a pane is whatever box an app lays out. It gives the `surface` fill, the `lg` corners and one `line` hairline round it, so no pane's edge can differ from another's.
- Every pane draws it. A card inside a pane, such as a face's own sheet, loses its edge and stands in the pane's.
- A pane never floats. A layer over it, such as a sheet, a menu or a popover, is an `ink-float` instead: `surface-raised`, corner `radius-xl`, and the ring in `shadow-float` as its one edge.
- The line sits in the box's border, so a box whose width is set from outside, such as a drawer that slides open, carries the class on the box inside it.

### TitleBar

The top edge of the window: where you are, find anything, run, and the one count of what needs you.

- Five things, always in this order: Back, the project `Chip`, search, the run chip, the Chief of Staff.
- Search sits on the window's centre, and both ends keep the rails' 8 pt margin, so Back lines up with the left rail and the Chief of Staff with the right one. The run chip and the Chief of Staff's button are one control height. `--ink-titlebar-inset` keeps room at the start for the window's own controls, such as macOS's traffic lights.
- `needs` is the only count in the frame. It reads "2 need you" beside the Chief of Staff's face, and the face hops while it is above zero. At zero there is no number.
- There is no bell and no toast for arrivals. When something new needs the person, this count changes and nothing else moves.
- Search finds agents, channels and threads, on `⌘⇧F`. It is not a command palette. `⌘K` turns the prompt at the foot of the window to the Chief of Staff; rare actions live in the More menu at the left of the `StatusBar`.
- Back carries its tooltip, `backTip` naming where it goes ("Back to Board") and `backKbd` its key, and `backDisabled` when there is nowhere to go back to.
- The `#face` slot draws the project's own face in the project chip, the picture or icon the person picked for it, where the chip otherwise shows a dot.
- The `#projects` slot is the project menu, a `MenuList` the chip opens in a `Popover` under it, with `close` in the slot and `v-model:projects-open` holding whether it is open. Without the slot the chip only names the project.
- `run` shows the project's run command; leave it out and the chip is gone. An app whose run needs more than a chip, such as stop and restart while it runs, puts its own control in the `#run` slot, in the same place.
- `chiefOpen` marks the Chief of Staff panel as open.
- Don't add a sixth thing. A control earns a place here only if it is used on every screen.
- It emits `@back`, `@search`, `@run` and `@chief`, and opens nothing itself but the project menu.

Props: `backDisabled`, `backKbd`, `backTip`, `chiefOpen`, `needs`, `project*`, `run`, `search`, `searchKbd` · Models: `v-model:projects-open` · Slots: `#face`, `#projects` with `close`, `#run` · Events: `@back`, `@chief`, `@run`, `@search`

### Rail

One side edge of the window, as a column of icon buttons.

- The left rail holds the views: Org and Board on top, Terminal at the bottom, and the app's More at its foot. One is `current`.
- `#foot` holds a control of its own under the bottom items, such as a menu's trigger: an `IconButton` at the rail's size in a `Tooltip` toward the page.
- The right rail holds the faces that open beside the work: Artifacts, Review, Files and History. The open one is `current`, and pressing it again closes it.
- `items` sit at the top and `bottom` at the foot; each is `{ icon, label, id, kbd, current, pressed, count }`.
- Every button is named by a `Tooltip` with its `label` and its `kbd`, opening toward the page: `side` is the window edge the rail sits on, `left` or `right`.
- `count` is how many the face holds, as a plain grey number under its button, shown only above zero.
- `@select` carries the item that was pressed. Give each item an `id` to tell them apart.

Props: `bottom`, `items*`, `label`, `side` · Slots: `#foot` · Events: `@select`

### StatusBar

The bottom edge of the window. It holds the usage meter, and the More menu at its left edge.

- `usage` is a percentage. It shows the word, the bar and the number together ("Weekly usage 13%"), because a number without its word is noise.
- `usageTip` is the detail behind the number, such as when the window resets, shown on hover.
- The default slot sits at the left. The app puts one thing there, the More menu: theme, faces, chat detail, update and Stop all agents. Don't add a second.
- It does not repeat where you are. The sidebar and the header already say that.

Props: `usage`, `usageLabel`, `usageTip` · Slots: `#default`

## Input

### Composer

The one text box where a person asks, answers or hands work over. Enter sends, Shift+Enter adds a line.

- One pill on the raised grey: an optional plus, your words, one hint, send. No outline; focus shows as a thin ring.
- `hint` is the one thing worth knowing before sending, in two or three words: "Wakes Auth", "Notifies no one", "Optional". One hint, never two.
- `attach` adds the plus button for attachments and mentions, and pressing it emits `@attach`. Model and mode pickers, if ever needed, go behind it.
- The send button is the `invert` disc and is quiet until there is text.
- Placeholders are short and verb-first: "Hand something over, or ask", "Message # auth", "Comment, or tell Kai what to change".
- `@send` carries the text, and the field clears after sending. `v-model` holds the draft when the app needs it. Set `label` when the placeholder alone would not name the box for a screen reader.
- `error` draws an `ErrorLine` under the box. Set it when a send failed, and put the words back in `v-model` so nothing is lost.
- `#input` replaces the textarea with an input of the app's own, such as one with mentions and files, and `#end` holds a part between the input and the hint, such as a popover the hint opens. With `#input`, `canSend` says when send is ready and the field is not cleared after `@send`. With neither slot Composer draws its textarea as before.
- `#start` holds the face of who hears it, before the words, at 24px, which leaves 12px on every side so its corner stays clear of the round one. Change it together with `placeholder` when the prompt turns to someone else.
- `#tray` holds what the prompt needs for a moment: commands, an ask, files. It rises out of the top edge and folds back into it with `trayOpen`, over `duration-slow`. Keep the focus in the box when it closes.
- `busy` turns send into Stop, which emits `@stop`, and `sendTip` names send in its tooltip. `hintOpens` makes the hint a button that emits `@hint` with itself as the anchor, and `hintTip` says on hover what the hint means.
- Don't add a toolbar, and don't put rules about how the channel works under the box.

Props: `attach`, `attachLabel`, `busy`, `canSend`, `error`, `hint`, `hintOpens`, `hintTip`, `label`, `placeholder`, `sendTip`, `trayOpen` · Models: `v-model` · Events: `@attach`, `@hint`, `@send`, `@stop` · Slots: `#start`, `#input`, `#end`, `#tray`

### RuleEditor

The rules somebody works by, as a card you type in: one line for each rule, grouped in parts. It is the only editor for rules, in the first run and in the app.

- `parts` are the groups, in order: `{ id, label, add, hasTaker }`. Write each `label` in the owner's own voice, "I take care of", "I leave to others", "My rules", and `add` as what its last line says, "Add a rule".
- `v-model` holds the lines of each part by its `id`, `{ owns: [{ text }], leaves: [{ text, taker }] }`. It never holds an empty line, so save it as it changes. Turning a file into lines and back is the app's work.
- It types like a document. Enter splits a line, Backspace at its start joins it to the one above, the arrows walk between lines, a pasted list becomes lines, and a line left empty goes.
- ⌘Z and ⌘⇧Z, and the two buttons above the card, undo and redo. Words typed together are one step, and so is a change the app makes to `v-model`. Draw the editor once the rules are there, with a `:key` of whose they are, so one lead's steps never reach another's.
- In a part with `hasTaker` each line ends with who takes it, and pressing the face opens `takers`, `{ id, agent, detail }`. `guess` gets the words of a new line and answers with a taker's `id`, now or later. Without an answer the line asks "Who?".
- `proposed` draws a suggested line in green where it would go, `{ part, text, taker }`. The answer is given where the change was asked for, such as the prompt: add the line to `v-model` or drop it, and clear `proposed`.
- `agent` gives the cursor its colour. `autofocus` puts it at the end of the first line. ⌘↵ emits `@submit`, for the main action of the screen around it.
- `readonly` shows the same card with nothing to press, while an agent writes the rules or for somebody who may only read them.
- It takes the width it is given, and the labels move above their lines when it is narrow. Give its box a height and only the lines scroll. `#head` stands left of undo, for a title or "Saved".

Props: `agent`, `autofocus`, `guess`, `parts*`, `proposed`, `readonly`, `takers` · Models: `v-model*` · Events: `@submit` · Slots: `#head`

### TextField

One line of text with a label above it and one line of help or error below.

- Always give a `label`; a placeholder is an example, not a name. `hint` explains what the value is for.
- `error` replaces the hint with an `ErrorLine` and rings the field in `danger`. Write it as what happened and what to do next: "I can't reach this repository. Check the name or connect GitHub."
- `size` is `md` (32px, desktop) or `lg` (40px, phone and sign-in; 16px text so the phone doesn't zoom). `mono` is for paths, commands and tokens. `icon="search"` puts an icon before the text.
- `autofocus` takes the focus as the field appears, for the one field a panel opens on, such as a filter or a new title, so typing lands in it.
- `type="search"` draws Ink's clear button once the field holds text, never the browser's, and a press empties the field and keeps the focus in it.
- `v-model` holds the text, and every other `<input>` attribute passes through (`type`, `placeholder`, `disabled`).
- For a message to an agent use `Composer`, not this.

Props: `autofocus`, `error`, `hint`, `icon`, `id`, `label`, `mono`, `size` · Models: `v-model`

### Select

A choice of one from a short list, with the same label, hint and error as `TextField`.

- Its list is Ink's menu in a `Popover`: the chosen option carries a check, the arrow keys open it from the button and move through it, and Escape or a pick returns the focus to the button.
- `options` are strings or `{ value, label, disabled }`, or groups `{ label, options }`, each drawn under a `MenuLabel` after the options outside any group, with no separator, as a team list under its domain. Use it for 3 to 12 options a group; for two, use a `Switch` or two buttons; for more, a searchable list.
- `placeholder` shows until something is chosen ("Choose a team"). Options are sentence case and parallel.
- The button takes the width of the option it shows. `v-model` holds the value, and every other attribute passes to the button (`disabled`, `aria-label`). `size` is `md` or `lg`, and `sm` sits at a toolbar's height beside a small `Button` and a `Chip`.

Props: `error`, `hint`, `id`, `label`, `options*`, `placeholder`, `size` · Models: `v-model`

### ErrorLine

The one line that says a try failed, on the thing that failed: Ink's x on `danger` and the sentence in `ink-secondary`. Composer, AskCard, TextField and Select draw it for their own `error`, so Ink has one error line.

- `text` says what happened and why, as one sentence. Add a second only when it says something new: a wait ("once the sidecar is back"), another place ("from its menu", "in the terminal") or another way ("open it from Finder"). A bare "again" is left out, since the line already says to try.
- It has no margin of its own. What holds it places it: under a field or a composer, at the foot inside a card, under a row's text in a list, or beside a pane's title for the pane's own action.
- It goes when the next try starts, and comes back only if that one fails too.
- A failure whose thing is not on screen, because its menu closed, is not an ErrorLine. That one is a `Toast`.

Props: `text*`

### Switch

A setting that is on or off and takes effect at once.

- The label names the thing that is on, not the action: "Print the morning brief". `description` says what on or off means in one line.
- On and off differ by position and by a solid or hollow thumb, not by a fill, so the switch stays quiet and still reads in one bit.
- `v-model` holds whether it is on. `disabled` keeps the state visible but fixed; say why in the description.
- For a choice that needs a Save button, or between two named options, use a `Select` or two buttons.

Props: `description`, `disabled`, `id`, `label` · Models: `v-model`

## Navigation

### Tabs

Views of the same thing, one visible at a time.

- Use tabs for views of one channel or ticket (Messages, DMs, Scope). Moving between teams is the sidebar's job, and moving between Org and Board is the rail's.
- Each tab is a small pill; the open one takes the raised grey fill. There is no underline.
- `tabs` are `{ id, label, count, attention }`. Labels are one word where possible. `count` is a plain grey number; add `attention` only when that count is waiting on the person, which puts it in the white circle of a `Badge` with `needs`.
- `v-model` holds the id of the selected tab, the first one when unset. Give the row a `label` for screen readers.
- Left and Right arrows move between tabs, Home and End jump to the ends.
- Keep it to four tabs. A view that is rarely opened belongs in a menu.
- Tabs share the row before it scrolls: each is at most 240 px and gives up width down to 72 px, or its whole width when that is less, so a short tab keeps its size. A long label ends on Ink's ellipsis and no tab is cut by the row's edge. Only a cut tab shows its whole label in a `Tooltip`. Past four tabs at a narrow width the row scrolls sideways.

- A tab's `state` makes the row a set of steps, lifted from New project's: every tab shows its number in a ring with a line between steps, `done` a check, the open step its number inverted, and a `waiting` step cannot be picked yet. A task's strip and New project's steps are Tabs this way.
- A tab's `tip` is a word in a `Tooltip` on hover and on focus, such as how a waiting step becomes one that can be picked, and a waiting tab still shows it, since it stays in reach of the pointer and only refuses the press.

Props: `label`, `tabs*` · Models: `v-model`

### Steps

Where you are in a fixed sequence: a wizard, a running job, or the stages of a ticket.

- Use it when the order is fixed and short: New project (Folders, Face, Domains, Rules, Create), Onboard again, a ticket from Draft to Refined. Views you move between freely are `Tabs`.
- `steps` are the labels, one or two words each. `current` is the index of the step you are on; set it to `steps.length` when every step is done.
- A step is read, not pressed, so its number sits in a rectangle. The current step is `ink` with its number on `invert`, a done step is `ink-secondary` with a check, a step to come is `ink-tertiary`.
- `back` lets the person press a done step to return to it, and `@select` carries its index. The current step and the steps to come are never pressed.
- It never animates and never shows a percentage. While a step runs, a `StatusLine` under it says what is happening.
- Keep it to five steps. Give the row a `label` for screen readers; it is "Steps" when unset.

Props: `back`, `current*`, `label`, `steps*` · Events: `@select`

## Overlays

The only layers that take `shadow-float`.

### Popover

A panel that grows out of the control that opens it, or stands beside one, or opens at a point for a context menu, and keeps every edge inside the window.

- Use it for anything that opens over the page and stays until it is dismissed: a menu, a picker, a short form, a hover card. A one-line hint is a `Tooltip`, never a popover.
- The `#trigger` slot is the control that opens it, on a press, or on hover with `hover`, which waits `delay` (400ms) and stays open while the pointer is over the trigger or the panel, until a press on a button or a link inside it closes it. Without a trigger, `at` opens it at a point, `{ x, y }` in the window, and it closes when the window scrolls, resizes or loses focus, while `anchor` opens it beside another element and follows it, such as the row a list's keys reach. `from` opens it out of a control that stands elsewhere, such as a button in a bar that several rows share, exactly as a trigger of its own would.
- Above or below its trigger, a press popover opens over it and holds it, so the button becomes a part of what it opened. With `align="start"` the button is the panel's first line, its first mark on the same line as the marks of the rows, and its chevron rides to the far end and turns. With `align="end"` the button keeps the panel's corner and the first line of a `MenuList` stops before it, so a button with only an icon takes `end`. A panel that opens upward does the same from its foot. Pressing the button there folds the panel back into it. What the panel draws is a copy, so a press reaches the panel and never the trigger's own handler, and the trigger itself is clear until the panel has folded back, so its words never show twice.
- What opens at `left` or `right`, beside an `anchor` or on hover stands beside its trigger, `gap` away, and fades in. What opens at a point grows from that point. `beside` asks for the same of a press popover, for a question about what the press does, where the person still needs to see the button they pressed.
- A hover card's trigger never takes the press, so a press inside it reaches the button or row it wraps. A press popover's trigger keeps its press, so the row around it does not take it too.
- `side` (`bottom`, `top`, `left`, `right`) is where it wants to be and `align` (`start`, `center`, `end`) how it lines up with the trigger along that side. It flips to the opposite side only when that side has more room, then slides inside the window with an 8px margin, 4px for one over its trigger, and it follows the trigger while it is open.
- Escape closes it and returns the focus to the trigger. A press outside it closes it, and a press in a popover opened from inside it counts as inside, so a picker in a form keeps the form open. `v-model:open` holds whether it is open, and the default slot gets `close`.
- `block` lets the trigger span its row, a full-width box that its words truncate in, for a hover card on a whole row such as a team in a tree. `inline` keeps it inline in a sentence, so a link's words may wrap, and places the panel from the first line the words fill.
- Other content than a `MenuList` starts right under the button with `align="start"`, and with `align="end"` it leaves the corner free itself: `--ink-seat-room` is how much its first line gives up.
- `label` names the panel as a dialog for screen readers. A menu leaves it out and names its `MenuList` instead.
- A panel that an app keeps in its own layout, such as a search over its field, grows the same way through `Grow`: `Grow.open({ home, panel, trigger, twin, body, corner })` from its `Transition`'s enter, `Grow.close` from its leave, and `Grow.rest(panel)` once a panel that is hidden and not removed is out of sight.

Props: `align`, `anchor`, `at`, `beside`, `block`, `delay`, `from`, `gap`, `hover`, `inline`, `label`, `side` · Models: `v-model:open` · Slots: `#trigger`, `#default` with `close`

### Menu

A button that opens a short list of actions.

- Use it for the secondary actions of an agent, a task or a channel. The main action of a screen is always a visible button, never an item in a menu.
- With `label` the trigger is a button with a chevron; without it, an icon button with three dots, which needs an `aria-label` ("More actions for Nova").
- `items` are `{ id, label, kbd, danger, disabled }` or `{ separator: true }`. Labels are verbs, with no icon beside them. Put the destructive item last, after a separator, with `danger`.
- `@select` carries the item's id and the menu closes. `v-model:open` holds whether it is open. Arrow keys move, Enter chooses, Escape closes and returns focus to the trigger; a click outside closes it.
- It is a `Popover` holding a `MenuList`, so it grows out of its trigger and flips or slides to stay in the window. A trigger with a `label` is its first line, and one with three dots its corner, unless `align` says otherwise. Keep it to seven items.

Props: `align`, `id`, `items*`, `label`, `size`, `variant` · Models: `v-model:open` · Events: `@select`

### MenuList and its parts

The menu inside a `Popover`, for one that holds more than `Menu`'s flat list.

- `MenuList` is the list. It takes the focus when it opens, or its `MenuField` when it has one, or else its checked item, the arrow keys, Home and End move between its items, and Tab closes the `Popover` it sits in as the focus moves on. One row is raised at a time, the one the keys reach or the pointer moves onto, and a pointer resting on a row never raises a second. A list that keeps the focus elsewhere, like a composer's, raises its `current` row instead, and `@point` gives it the index of the row the pointer moves onto. A pick opens with its checked row in the middle. `rows` gives a list that scrolls its height: that many whole rows and a half under its head, so the last row in view is cut through its text, which is the mark that more lies below, and at its end it stops on a whole row. A hairline marks only a seam with a fixed part in the same box, a pick's head the rows pass under or a part before or after the list, and never the box's own border. Name it with `label`. `flat` stands it in the box it is put in, with no card of its own, as it stands inside a `Popover`, for a list that takes a panel's body in place of floating over it.
- `MenuItem` is one action: its words in the default slot, `detail` for a second line under them, `kbd` for its key, `icon` only where the icon is the clearest name, `danger` for the destructive one, last. `checked` makes it a check that stays, and `checked` with `radio` one choice of several. `current` marks the view that is open. `#lead` replaces the icon with a mark that is not an icon, such as an agent's state, and `#end` holds anything that lines up after the words, such as a command or the value a row picks. `opens` draws an arrow after it, for a row that swaps the list for a pick of its own, and a disabled row draws none, since it opens nothing: say why in a `Tooltip` beside the menu.
- `MenuBack` heads that pick: a Back row, whatever its slot holds, such as the pick's `MenuField`, and a small gap, emitting `@back` to bring the first list back. It stays at the top while only the rows under it scroll. `label` renames it.
- `MenuHead` is that fixed head without the Back row, for a pick that opens on its own, such as an icon pick beside a field: whatever its slot holds, then a small gap.
- `MenuLabel` names the group under it in the label style, and `MenuSeparator` divides groups by space alone, with no line. A group that its trigger already names takes no label.
- `MenuField` filters the list. Enter emits `@enter`, the cue to take the first item shown, and the down arrow moves into the list.

Props: `MenuList`: `autofocus`, `flat`, `label`, `rows` · `MenuItem`: `checked`, `current`, `danger`, `detail`, `disabled`, `icon`, `kbd`, `opens`, `radio`, `#lead`, `#end` · `MenuBack`: `label` · `MenuHead`: `#default` · `MenuField`: `label*`, `placeholder` · Models: `MenuField` `v-model` · Events: `MenuList` `@point`, `MenuBack` `@back`

### Tooltip

A one-line hint that appears when the person hovers or focuses a control.

- Use it to name an icon button, show a shortcut (`kbd`), or give the detail behind a state ("Waiting on staging keys since 09:31"). It is detail on demand: nothing a person needs in order to act belongs only in a tooltip.
- It wraps exactly one child and describes it for screen readers. `label` is a few words, sentence case, no full stop.
- It opens after 400ms on hover (`delay`), at once on focus, and closes on leave, blur or Escape. A press closes it until the pointer or the focus leaves, so it never sits over the menu or the page its control opened. `open` forces it, for tests and tours.
- It draws above every pane, rail and popover, and keeps inside the window: `side` (`top`, `bottom`, `left`, `right`) is where it wants to be, and it flips or slides when that side has no room. A control on a rail takes the side that faces the page, so its hint never covers the next button.
- Touch screens have no hover, so on the phone the same text must be reachable another way, usually by opening the thing.
- The default slot is the one control it describes.

Props: `delay`, `id`, `kbd`, `label*`, `open`, `side`

### CutText

One line of text that ends on Ink's ellipsis when its box is too narrow, such as a commit's subject or a branch's name in a row.

- Only a cut line shows its whole text, in a `Tooltip`, so a line that fits has no hint at all. Never put the whole text in a native `title`.
- A class given to it lands on its outer box, so a row lays it out like a span, with `flex-1` and `min-w-0`, and the line inside fills it.
- When the line shows a short form of something longer, such as a path from home, use a `Tooltip` with the long form instead, since that hint adds what the line leaves out.

Props: `text*`

### Toast

A short confirmation of what just happened, with a way back.

- Only for a result whose thing has left the screen, such as a thread archived out of its list. Anything still on screen shows its result on itself (principle 16). The sentence states the result in the past tense: "Notes archived."
- `actionLabel` adds one action, which emits `@action`; for anything that can be reversed it is "Undo". Never put a second decision in a toast.
- `duration` (milliseconds) emits `@close`, the app's cue to remove it, and draws a one-pixel line that drains. Hovering or focusing it pauses the countdown. Give an undoable action at least 8 seconds.
- It floats (`ink-float`) at the bottom centre on the phone and the bottom left on the desktop, one at a time.
- Failures are not toasts. An error stays on the thing that failed, says what happened and what to do next. The one failure a toast carries is one whose thing is no longer on screen, such as an action from a menu that closed, and that toast says where to go next: "Could not rename Notes. Try again from its menu."
- `dismissible` shows the close button, which also emits `@close`.

Props: `actionLabel`, `dismissible`, `duration` · Events: `@action`, `@close` · Slots: `#default`

## Motion

Scenes for the moments that are motion graphics: a first run, an arrival, a hero, the film. The working interface never uses them; its moves are `Space`, from one screen to the next, `Fold`, inside one, and `Flow`, for what is given to an agent and what comes out of one.

### Space

`Space.move(change)` takes the window from one state to the next as one place. A function, not a component.

- Give a thing the same `data-space` key on both screens and it is one thing: a project's card and its board, a ticket's card and its page. Its box grows from one to the other and folds back, with its corners and its fill.
- `data-space-move="carry"` is for what looks the same on both, such as a title, a face or a tag. It travels whole.
- `data-space-move="zoom"` goes on a whole screen that is a small thing on the next one, such as a project that is a row in a list of projects. Its picture gets smaller with its box until it is the row, and pressing the row brings it back over the list.
- `data-space-hold` goes on the part of a growing thing that both screens show, such as the prompt of a chat that gets the whole window. That part never fades, and the box opens around it.
- `data-space-from` names what a new thing opens out of when it has no counterpart of its own, and it folds back into the same.
- Make the change inside `move`: it reads the screen before and after. What has no counterpart leaves where it stands, and what is new with a key arrives once there is room, one piece after another.
- What stays where it is stays live, so it can be pressed while the rest moves. A second `move` takes the screen to where the first was going and starts from there.
- The focus follows the thing it was in: a ticket that opens takes it, and the card it folds back into gets it again.
- Keys are unique on a screen. Put `carry` on something that fits its text, such as a `span`, so it is not stretched on the way.
- With `prefers-reduced-motion` the change is made at once.
- `Space.flow(change)` is for a change that moves only ink, such as handing something to an agent. The rest of the page changes at once, and no picture of it is taken, so it can answer every press. `Space.move` takes the ink along by itself.

```ts
const open = (id: string): Promise<void> => Space.move(() => { ticketId.value = id; });
```

### Fold

A row that folds shut in place and opens again.

- Use it for a row that leaves or comes back in a list: a removed folder, a dismissed card, an undone delete. The rows below close up as it folds, so nothing jumps.
- `open` folds it shut when false; a closed fold takes no presses and no focus. For a list driven by its data, put each row's `Fold` in `<TransitionGroup name="ink-fold">` instead: a row removed from the data folds shut and an added one opens where it belongs.
- It folds over `duration-base`, its contents fading up as it goes. Keep the space between rows inside each row, since a list's `gap` stays behind a closed fold.
- Outside Vue it is `ink-fold` with an `ink-fold__body` inside, closed by `data-open="false"`.

Props: `open`, `tag` · Slots: `#default`

### Flow

The sheet of live ink over a page.

- Put one around everything ink travels through, usually the whole window. Each `Blot` inside is one piece of ink, and the sheet takes no presses.
- Change what is on the screen inside `Space.flow`, or inside `Space.move` when boxes travel too. It reads where every blot stands before and after. The same `id` on both sides is one piece and flows from one place to the other, whatever its size and its drawing.
- A press while ink is moving is never lost and never waits. What was falling turns round, and what was on its way goes somewhere else from where it is.
- Give the ink room: what leaves the box of the `Flow` is cut off.
- Two screens may be there at once while the old one fades, as in `<Transition name="…">`. Never use `mode="out-in"`: the ink would find nothing to flow to.

Slots: `#default`

### Blot

One piece of ink on the page.

- Empty it is a round drop. `path` gives it an outline and `cuts` the lines cut into it, both drawn 32 units wide round 16 16, with `pen` as the width of the lines and `turn` in degrees. Every point of the outline must be in a straight line of sight from the middle. Keep a drawing as one object of type `Drawing` and bind it: `v-bind="PEAR"`.
- With an `AgentAvatar` in it the agent is ink: a drop that lands as one takes its shape and its colour, and opens its eyes.
- Its width is the size of the piece, 32px when unset. Set it with a class. An avatar brings its own.
- `from` is the `id` of what it comes out of and falls back into. Without it, or while that one is not on the screen, it swells and shrinks where it is. `leave="shrink"` makes it do that anyway.
- `pour` makes it arrive as a stream that runs from its home and lands, `for` seconds later (0.62). Use it when an agent makes several things at once. The home stays where it is until the last one has landed.
- `at` is how many seconds after the change it sets out. When unset, each new blot goes 0.05 s after the one before it. When they land in a row beside their home, let the farthest go first, so none runs into another.
- Leave the cuts out below about 30px, where they fill in.
- Never put a blot in something that moves in by itself, such as a `Cue` or `ink-arrive`: the ink brings it.

Props: `at`, `cuts`, `for`, `from`, `id*`, `leave`, `path`, `pen`, `pour`, `turn` · Slots: `#default`

### Scene

One motion graphic with its own clock.

- Use it where the person arrives or waits and there is no work on screen yet: the first run, an empty workspace coming to life, a landing hero. Never over a conversation, a board or a review.
- Everything inside is placed on the scene's clock in seconds, with `Cue`, `Kinetic`, `Drop`, `Pour` and `Count`. Give the scene a size; it is the box its drops and lines are measured in.
- `clock="once"` (the default) lets the browser play it, and it holds its last frame; `@end` fires after `length` seconds, or at once with `prefers-reduced-motion` when the last frame is what shows. `clock="loop"` plays it again and again and needs `length`. `clock="frame"` shows the moment `now`, for a still, a scrubber or a film.
- Make the last frame the real screen, and let cues that belong to it stay (no `out`). When it loops, give everything an `out` shortly before `length` so the scene empties before it starts again.
- `still` is the moment shown to a person who asked for less motion; the last frame when unset. `replay()` starts it again and `finish()` goes to its last frame; both are exposed.
- A click or a key never changes its pace. `wait` holds the scene at its first moment, with nothing shown, until what it needs has loaded.
- One scene on a screen. Keep the time before the first pressable thing short, and keep that thing pressable from the moment it is drawn.

Props: `clock`, `length`, `now`, `still`, `wait` · Events: `@end` · Slots: `#default`

### Film

A scene drawn by hand, over the screen it ends as.

- Use it when shapes turn into other shapes, which cues cannot do. When things only come and go, a `Scene` with cues is enough.
- The slot is the finished screen. The film plays over it and leaves, and it is all that shows with `prefers-reduced-motion`, unless `still` names a moment to hold.
- `make` is given the film's root element and returns `{ length, render }`, where `render(now)` draws the moment `now` in seconds. A film is a picture of any moment and remembers nothing between frames, so it can be scrubbed, drawn again at a new size and rendered for a video.
- It is a `Scene`, so `Cue` and `Kinetic` in the slot share its clock, and `clock`, `now`, `still`, `@end`, `replay()` and `finish()` work as they do there. `hold` keeps the finished screen for that many seconds before a loop starts over. It waits up to a second for the fonts, because it measures type.
- `make` is read once, when the film starts. Give the film a `key` to start another.

```vue
<script lang="ts" setup>
import { AgentAvatar, Button, Film } from "@cela/design";
import { firstRun } from "@cela/design/film";
</script>

<template>
  <Film :make="(root) => firstRun(root, { domains, folders })">
    <div data-film="face"><AgentAvatar name="Chief of Staff" rank="chief" :size="160" /></div>
    <div data-film="name">Sidecar</div>
    <h1 data-film="title">Folders in, an organization out.</h1>
    <p data-film="lead">Pick the folders of one project.</p>
    <div data-film="go"><Button variant="primary">Choose folders</Button></div>
  </Film>
</template>
```

`firstRun` puts Chief of Staff on top. `who` puts someone else there, such as the lead of one project, and `out` changes how the title ends. The face and the title inside the `Film` have to say the same.

To draw one of your own, see [FILM.md](./FILM.md): a whole small film, and everything in `@cela/design/film`.

Props: `clock`, `hold`, `make*`, `now`, `still` · Events: `@end` · Slots: `#default`

### Player

A video with Ink's own controls: one pill over the film, with play, the time, the line, the sound and full screen.

- Use it for any video a person watches, in place of the browser's `controls`. For a scene that is drawn, use `Film`.
- `invite` is for a film on a page. It plays silently while it is looked at, under one button with these words ("Watch with sound"). A press starts it from the beginning with its sound, and the button grows into the controls. It pauses while less than half of it is on screen, and goes on when it is back.
- With `prefers-reduced-motion` the silent film stands still on its `poster` until it is pressed.
- The controls leave 2.4 seconds after the pointer rests, and never while the film is paused. A press on the film pauses it, and on a touch screen brings the controls and puts them away.
- Space or K plays and pauses, the arrows go 5 seconds back and on, M is the sound and F is full screen, wherever the focus is inside the player.
- While the film loads, the played part of the line breathes. Nothing spins.
- Serve the film from a place that answers `Range` requests, or a browser that opens it for the first time can't jump along the line. Cloudflare's static assets don't.
- `label` says what the film is, for a screen reader. The corner is `radius-xl`, and a class changes it.

Props: `invite`, `label*`, `poster`, `src*`

### Cue

One thing that comes in at a time on the scene's clock, and leaves at another.

- `at` is when it comes in and `for` how long that takes (0.6 s); `out` is when it leaves, never when unset, and `outFor` how long that takes (0.4 s).
- `enter` is the way in: `in` fades as it rises 8px, `draw` draws a path that has `pathLength="1"`, `swell` grows from nothing with one soft overshoot, for a row's mark as a list arrives, `open` unclips from a small part of itself, the middle of its top edge unless `--clip` gives another `inset()`, for a card that opens where a drop lands, `none` is there from the start. `leave` is the way out: `fade`, `melt` (it blurs and shrinks, as a thing does when it turns to liquid) or `shrink`.
- `tag` is the element it draws, a `div` when unset; inside an `svg` make it the `path`.
- Tune a move with `--dx`, `--dy` and `--s0` in its style: where it rises from and at what scale.
- Outside Vue it is the class `ink-cue` with `--at`, `--for`, `--out` and `--out-for`; `Cues.style` and `Cues.classes` give the same from script, and `Cues.stagger` spreads one timing over a list.

Props: `at`, `enter`, `for`, `leave`, `out`, `outFor`, `tag` · Slots: `#default`

### Kinetic

Type whose words rise through a mask, one after another, and leave upward.

- Use it for the one sentence a scene says, set large. It is never body text and never a label.
- `text` is the sentence; a line break in it starts a new line. `by="line"` raises each line as one piece instead of word by word.
- `at` is when the first word rises and `stagger` the gap to the next (0.09 s). `out` is when the first one leaves; the rest follow at half the gap.
- To replace a line, put two in the same place and give the second an `at` just after the first one's `out`.
- `tag` is the element, a `p` when unset; make the sentence that stays on the final screen its `h1`. A screen reader hears the whole sentence once.

Props: `at`, `by`, `for`, `out`, `outFor`, `stagger`, `tag`, `text*`

### Liquid

The surface on which drops join where they touch and pull apart in strings.

- Put every `Drop` and `Pour` of a scene inside one `Liquid`; it covers the scene and takes no presses.
- It draws one outline in `ink`, in both themes and over any background, and never in a colour: colour belongs to agents.
- Nothing but drops and pours goes inside. Text and faces sit above it, as cues of their own.
- `goo` is how far drops reach for each other, in pixels: 20 when unset, less for drops smaller than 24px. A `Drop` can set its own.

Props: `goo` · Slots: `#default`

### Drop

One drop of ink.

- `x` and `y` are where it rests, in pixels from the scene's top left, and `size` its width.
- With `from` it wells up there and flows to `x`, `y`, and at `out` it flows back the way it came, stretching as it speeds up. Without `from` it swells in place, with one soft overshoot as others land in it.
- `leave="shrink"` makes it vanish where it is, for a drop that has joined a larger one or that a face covers.
- A thing becomes liquid in two moves: the thing leaves with `leave="melt"` as a drop of its size wells up in the same place.

Props: `at`, `for`, `from`, `goo`, `leave`, `out`, `outFor`, `size`, `x*`, `y*`

### Pour

Ink that runs along a line and lands as a drop.

- Use it where one thing gives rise to another along a line the person can see: a lead under the Chief of Staff, a team under its lead.
- `path` is the points it runs through, in pixels from the scene's top left, and `bend` how round its corners are. It leaves at `at` and lands `for` seconds later, as a drop `size` wide, with a stream `thick` pixels wide behind it.
- The pour dries once it has landed. Put a `Drop` where it lands, coming in just before, to keep the ink there.

Props: `at`, `bend`, `for`, `path*`, `size`, `thick`

### Count

A number that counts up in tabular mono.

- Use it for the small commentary of a scene: "7 folders read", "11 teams proposed". The number always has its word beside it.
- It counts from `from` (0) to `to` over `for` seconds (1.2), starting at `at`. A screen reader hears the final number.

Props: `at`, `for`, `from`, `to*`

## Sidecar, the team

### TeamRow

A team in the sidebar: its name and its lead's face. A second line appears only when something is off.

- One row per team, named as its channel. `lead` is the team's lead with its face; the face's motion is the team's state, so there is no pill and no count.
- `note` adds the second line, and only for something the person must know: "Billing is waiting on you". When nothing is off, there is no second line.
- `current` marks the open team.
- A team with nobody working shows its name alone. An empty row is the calm state, not a gap to fill.
- Use `OrgTree` for the whole org as a map, and `RosterRow` for one agent.
- `@open` is the row and `@note` is the second line.

Props: `current`, `lead`, `name*`, `note` · Events: `@note`, `@open`

### Checkbox

A box that is ticked or not, lifted from the editor's to-do: empty on the line that meets 3:1, a check in ink once ticked.

- Use it for a to-do, a task list and a tester's list. A setting that turns on or off at once is a `Switch`.
- `v-model:checked` holds whether it is ticked. `label` names it for a screen reader, and says what a press does: "Mark as done".

Props: `label*`, `checked` (v-model)

### Disclosure

A group that folds in place, lifted from the tree's head: its chevron turns as it opens and its rows come out from under it, its label and a count as a plain grey number, on the row's height and fills.

- Use it for a list or a block that folds under its own head: a review's group of changes, a folded team, an older section of a list.
- `v-model:open` holds whether it is open, and it starts open. The default slot is what folds; `#end` holds a part that sits at the head's end, such as a `Chip`.
- A turn's head that sums finished work in one line is a `Trace`, not a disclosure.

Props: `label*`, `count`, `open` (v-model) · Slots: `#default`, `#end`

### ListRow

One row of a list that opens what it names, lifted from the tree's row: no fill at rest, the raised fill under the pointer and on the row that is open, Ink's focus ring.

- Use it for a list that is not a menu and whose rows open something: a DM, a page in the reader, a search result, a turn. A row that picks one of several in a popover is a `MenuItem`; the files an agent changed are a `FileList`.
- The default slot holds what the row shows, laid out and coloured by its owner: a face, a name, a line, a time. The row sets its fill, its ring and its height, and no colour of text.
- One line keeps one height, 30px, and more lines grow it.
- Mark the row that is open with `current`.

Props: `current` · Slots: `#default`

### RosterRow

One agent in the sidebar roster: avatar, name, one line of activity, and an inverted count when items wait on the person.

- The roster replaces a list of chats. Agents are the objects; people come back to the same agent over time.
- Put rows inside a `ink-roster` container (`sidebar-width`, `surface`). Group them under labels such as "Team" or "Domains".
- `activity` is one line, present tense, no trailing period: "Reviewing 2 pull requests". It truncates; the full text lives in the channel.
- `waiting` shows the inverted badge. Use it only for items that need the person, never for unread messages.
- The Chief of Staff (`rank="chief"`) is always the first row, above the domains; it needs no `title`.
- Mark the open channel with `current`. Order rows by what needs the person first, then by recent activity.

Props: `activity`, `color`, `current`, `eyes`, `name*`, `rank`, `shape`, `state`, `title`, `waiting`, `wear`

### OrgTree

The whole team in one view: the Chief of Staff on top, one lead per domain under it, and each lead's contributors below. Or every project in one view, with a lead per project and the leads of its domains below.

- This is the map of who hands work to whom. Use it for the team overview and for picking a channel; use `RosterRow` for the everyday sidebar.
- `chief` is one agent. `domains` is a list of `{ name, lead, members }`; every agent is `{ name, state, activity, waiting }` and may carry its `shape`, `eyes`, `color` and `wear`.
- An agent's face follows its place in the chart, unless it says its own `rank`. For every project in one view, `domains` holds the projects, each `lead` has `rank: "project"` and each member `rank: "lead"`.
- It lays itself out by the width it is given, not the screen: a chart with `line-strong` connectors when there is room, an indented outline under 520px (phone, sidebar). Same markup, same reading order.
- Each agent is a button. Pass `current` (a name) to mark the open one and listen to `@select`, which carries the name, to open another.
- `activity` is one line, present tense. `waiting` shows the inverted count, only for items that need the person.
- The avatars carry the state; don't add state pills here. Keep it to what fits without scrolling sideways: beyond five domains, show the outline.

Props: `chief`, `current`, `domains`, `label` · Events: `@select`

### ChannelHeader

The top of a channel: what it is, who is in it, and the few actions that apply to the whole channel.

- `kicker` says what kind of channel it is ("Domain", "Team"); leave it out for a direct channel with one agent.
- `title` is the domain, team or agent name. `meta` is one line of counts in plain words: "3 agents · 2 tasks in progress · 1 blocked".
- `agents` shows up to five 24px avatars, lead first; the rest collapse into "+3". Their motion is the status of the channel at a glance.
- The default slot holds the channel's actions: at most two, small, never primary. The primary action of a channel lives in the composer or the approval bar.
- It sits on `canvas` with a `line` rule below; keep it one row tall.

Props: `agents`, `kicker`, `max`, `meta`, `title*` · Slots: `#default`

### AgentCard

One agent's profile: who it is, what it is doing now, a few facts, and what you can do with it.

- Use it as a hover card on any avatar or name, or as the header of an agent's side panel. It is 320px wide and never the main content of a screen.
- `name`, `rank` and `state` draw the 56px avatar and the state pill; pass its `shape`, `eyes`, `color` and `wear` so the face matches the roster.
- `title` is a short line: the domain and the role ("Auth · contributor"). `activity` is one sentence about now.
- `facts` are up to four `{ label, value }` pairs. Use numbers and names, not sentences.
- The default slot holds actions, small. Use a primary button only when the agent is waiting on the person ("Review 2").

Props: `activity`, `color`, `eyes`, `facts`, `name*`, `rank`, `shape`, `state`, `title`, `wear` · Slots: `#default`

### Message

One entry in a channel's timeline: an agent's message, a person's message, or a system event.

- Agents get an `AgentAvatar`; people get an outlined monogram. Never mix the two looks.
- `from="event"` renders a centred mono line between hairlines for things that happened rather than were said: "Routine created · daily 08:00", "Rate limiting moved to Review".
- Put messages in an `ink-thread` container (max `column-width`) on `canvas`. Inline `code` gets a `surface-raised` chip.
- Agents write in the first person and lead with the outcome. Long output collapses; the full log is one click away, not on screen.
- Interactive results (a draft ready to send, a diff to approve) go in a `ReviewCard` inside the thread, not in plain text.

Props: `color`, `eyes`, `from`, `name`, `rank`, `shape`, `state`, `time`, `wear` · Slots: `#default`

### Bubble

One message in a chat between a person and an agent, texted like in a messaging app.

- `side="theirs"` hangs on the left in the colour of who says it, `side="mine"` on the right in grey. `color` is the agent's. A chat with one agent sets `--ink-who` on its own box instead, and every bubble in it takes that colour. The Chief of Staff has no colour, so its bubbles stay `surface-raised`.
- Put bubbles in a flex column with `container-type: inline-size`, 3px apart. `above` and `below` say that the same speaker has a bubble right there, and tighten those corners, so a run reads as one turn.
- One bubble is one short thought, up to 560px. `wide` lets a table, code or a card go to 680px.
- `#attached` holds what the message brings, such as a page or a file, under its words and nearer the edge.
- `#aside` holds the time and the icons that act on the message. They stand beside the bubble, which leaves them room at any width, and show on hover, on focus and while a menu opened from them is open.
- `arriving` is for a message that has just come. It grows out of its own bottom corner, on the side of who says it, over `duration-arrive`, and stays in its place while the app slides the ones above it up at the same pace. History opens without it.
- `reactions` stand on the corner away from the bubble's side, each a `Reaction`, and a new one grows out of the bubble's edge. A press on one sends `@react` with its emoji. On a bubble of the person's own they can't be pressed.
- `marked` draws a ring for a moment around the message that a quote leads to.
- For a channel, where many speak and each entry has a face and a name, use `Message`.

Props: `above`, `arriving`, `below`, `color`, `marked`, `reactions`, `side`, `wide` · Events: `@react` · Slots: `#default`, `#aside`, `#attached`

### Quote

Words someone said before, over what is said about them now: a thin line on the left and quieter text.

- Use it for the passage an answer or a comment is about. It comes first, and the new words stand 8px under it at full ink.
- It has no box and no fill, so it reads as part of the bubble, card or page it is in. The line and the words take the ink of whatever they stand on.
- `linked` is for a quote whose words are on screen too: it becomes a button, and `@click` goes to them. `marked` on the `Bubble` they came from shows where the person landed.
- `lines` cuts a long passage where only a reminder is needed, such as over a field. In a message it shows whole.
- `size="sm"` is for a bar or a card in a side column.
- A quote in rendered Markdown is drawn by the app, not by this component, so its style takes the same look with `@apply ink-quote`.

Props: `lines`, `linked`, `size` · Slots: `#default`

### Reaction

One emoji under a message, with how many put it there and who.

- `names` is who reacted, as a sentence would list them: "Nova, Iris and you". It is the hint on hover and what a screen reader says.
- `count` shows from 2 up. `own` is for one the person put there too, and a press takes it back. `@toggle` is the press.
- `locked` is for a message the person can't react to. `gone` is for a reaction whose agents have all left: it stays, quieter.
- `code` is the emoji's short name, such as "shipit", for the hint.

Props: `code`, `count`, `emoji*`, `gone`, `locked`, `names*`, `own` · Events: `@toggle`

### BoardCard

A ticket on the board: its title, its team, and the one line that says where it stands.

- Columns are the standard five, left to right in the order work flows: Backlog, Todo, In progress, Review, Done. Don't reorder or rename them, and don't add a Blocked column.
- `id` is the ticket's key, such as "CELA-173", at the top left in `ink-label`, above the title. A ticket with no id has no line there. The card shows the ticket's `team` under the title.
- `needs` is `{ verb, note }` for a ticket that waits on the person: the verb they will do ("Sign off", "Answer") and, when it helps, who asked. A blocked ticket stays in its column and is marked this way.
- `doing` is `{ agent, text }` for a ticket in progress: one present-tense line, with the agent's moving face.
- `badge` is one read-only word about the ticket: "Draft", "To refine", "Refined", "QA passed".
- `agents` stacks small avatars of who is on it. `meta` is a short count such as "3/5 checks".
- Titles are outcomes, not activities: "Rate limiting on login", not "Working on login".
- The whole card is the click target; it grows into the ticket. The verb on a card is a label, not a second button.
- `space` is the key the card travels under in a `Space` move, such as `ticket:7`. Its title is `ticket:7:title` and each face `ticket:7:` and the agent's name, so the ticket's page carries them with the same keys.

Props: `agents`, `badge`, `doing`, `id`, `meta`, `needs`, `space`, `state`, `team`, `title*`

## Sidecar, the work

### ToolCall

One thing an agent did with a tool: what kind, on what, how it went and how long it took.

- This is detail on demand. Show tool calls inside an expanded message or a task log, never as the default view of a channel.
- `kind` is `read`, `edit`, `run`, `search`, `web`, `think` or `tool`; it sets the icon and the word. `tool` is the wrench, for any tool none of the others name. `target` is the path, command, query or address, in mono, cut with an ellipsis.
- `status` is `running` (a rippling dot, since a running tool is Working), `ok` (a check), `error` (a `danger` cross) or `stopped` (a dash in `ink-tertiary` and the word Stopped, for a call whose turn ended before it answered, never `caution` or `danger`). `duration` is short: "0.4s", "2m".
- `additions` and `deletions` count an edit's lines, in `success` and `danger` before the status, with the same +N and -N `FileList` uses.
- The default slot is the detail (a few lines of output or a diff summary), which scrolls on its own past 20 lines, holds the scroll inside it and shows its scrollbar on hover. With a slot the row becomes a button that opens it. `v-model:open` holds whether it is open, and it starts closed.
- The row is the head (icon, word, target and counts), then the `#actions` slot, then the status, time and chevron as its last group, so they end on the same edge on every row. The actions, such as Review, sit outside the head's button, so a button never sits inside another. A click on the head or the last group opens the detail, and the keyboard opens it from the head, whose description is the status word.
- Stack rows in an `ink-tools` container. Group a long run under one line ("Ran 14 tools") and open it on request.

Props: `additions`, `deletions`, `duration`, `id`, `kind`, `label`, `status`, `target*` · Models: `v-model:open` · Slots: `#default`, `#actions`

### Timeline

What happened on a task, in order: a time, who, what, and how each step stands.

- Use it for the history of one task or one review card ("How I got here"), newest last. It answers "what did the agents do while I was away".
- Each item is `{ time, agent, title, detail, state }`. Write `title` as the rest of a sentence that starts with the agent's name: "wrote the plan".
- `state` uses the seven agent states and sets the mark: a check for done, a pulsing dot that ripples for working, a pulsing dot for thinking, a dashed ring for blocked, a `danger` cross for failed, and the one inverted mark for the step that needs you.
- Times are 24-hour in mono. `detail` is one line; longer output belongs in a `ToolCall` or `TerminalBlock`.
- At most one item should be inverted. If several steps wait on the person, they belong in the review queue, not here.

Props: `items*`

### TerminalBlock

A command an agent ran and what came back: the command, its exit status, how long it took, and the tail of the output.

- The header is the summary: the command in mono, then "exit 0" with a check, or a `danger` cross and the code, then the duration. While it runs, a pulsing dot that ripples and "running".
- `output` shows its last `maxLines` lines (8 by default), because the end of a log is where the answer is. A button reveals the earlier lines.
- No colour inside the output, and no ANSI styling: strip escape codes before passing the text in.
- Long lines scroll sideways inside the block; the block itself never grows wider than `column-width`.
- For the files a command changed use `FileList`; for the changes themselves use `DiffBlock`.

Props: `command*`, `duration`, `exitCode`, `maxLines`, `output`, `running`

### FileList

The files an agent changed, with what happened to each and how much.

- This is the left side of a code review: the list here, the selected file's `DiffBlock` beside it. Pass `current` (a path) and listen to `@select`, which carries the path.
- Each file is `{ path, status, additions, deletions, reviewed }`. `status` is `added`, `modified`, `deleted` or `renamed`.
- Meaning never rests on colour: added is "+" in `success`, modified is "~", deleted is "-" in `danger` with the name struck through, renamed is ">".
- The folder is quiet and is cut first when space is short; the file name is never cut.
- `reviewed` adds a check once the person has opened the file. The header totals the list; override its text with `title`.

Props: `current`, `files*`, `title` · Events: `@select`

### DiffBlock

What an agent changed in one file: line numbers, a + or - sign and a row tint, in Geist Mono.

- The consumer provides `file` and `lines` (`{ n, type: 'add' | 'del', text }`). The header counts added and removed lines.
- Added rows use `diff-add-bg` with a `success` sign; removed rows use `diff-remove-bg` with a `danger` sign. Text stays `ink`. The sign always carries the meaning, so the block reads in one bit and for colour-blind people.
- Inside a `ReviewCard` preview the block bleeds to the preview's edges. Show only the changed region with two lines of context; link the full file instead of pasting it.
- One file per block. For several files, stack blocks, largest change first.

Props: `file*`, `lines*`

### Table

Several things compared on the same points: an agent's comparison in a chat answer, or a page that sets two ways of working side by side.

- The default slot is plain table markup, `thead` and `tbody` with `tr`, `th` and `td`, so a cell holds a link, code or a `Tag` and stays a real table cell.
- The first column is the label column, in weight 500. With room, every column is as wide as its longest line, so a short label stays on one line. No column is wider than 20em, where it wraps between words, the label column too, because an agent writes whole sentences there. With less room the columns share the row: a long one gives up width down to 9em, about five words a line, a short one keeps its own width, and only when those floors do not fit does the table scroll sideways.
- Rows are split by a `line` hairline. There is no outer border and no line between columns.
- The table takes its container's text size, `body-lg` on a page and `body` in a chat.
- A word never breaks between letters. When its columns don't fit, the table scrolls sideways inside its own box, and a `line` hairline stands on the side that has more, through `ink-scroll-edge-x`.
- `dim` takes a column number from 2 to 5 and sets that column in `ink-secondary`, for the side a comparison argues against.
- `stack` lays each row out as a block when the table is narrower than 640px: the column names hide, and each cell starts with its own name, from the `data-label` the caller sets on it. Use it on a page read on a phone. A chat table leaves it off and scrolls sideways.
- To fix column widths, put a `colgroup` in the slot. No sorting, sticky head, row hover or clickable rows: a row that opens something is a list, not a table.

Props: `dim`, `stack` · Slots: `#default`

### LineChart

One thing that fills up over time, drawn small under its name: how much of a limit is used, and whether it lasts until it starts again.

- It takes only numbers. Each of `points` is `{ x, y }`, both from 0 to 1: how far along, and how full. The last one is now, and it gets the dot.
- The dotted line on top is full. `ahead` is where it is heading, dotted from the last point, and `empty` how far along nothing is left, from where the ground is grey.
- The line takes the text's colour, so set `color` on it, and only where the number beside it has the same one.
- It fills its container's width and is 36px high. Give it a height where it stands alone.
- It has no axis, no numbers and no legend, because the words beside it say them. `label` says it all to a screen reader.
- Not for several lines, or for values someone has to read off: that is a `Table`, or a drawing ([DRAWINGS.md](./DRAWINGS.md)).

Props: `ahead`, `empty`, `label*`, `points*`

## Assistant

### ReviewQueue

The home screen of the assistant: how many decisions are waiting, then one review card for each, or the Chief of Staff with nothing to ask.

- The default slot holds `ReviewCard`s, the newest decision first. `count` is how many decisions wait: the title shows it ("2 to review"), and zero shows the empty state.
- `subtitle` sets expectations in one line: who prepared this and how long it will take ("Prepared while you were away. About 2 minutes.").
- With nothing to review it shows the empty state: the idle Chief of Staff, "Nothing needs you", and one sentence about what happens next. Never a blank page, never a spinner.
- The queue is the only place where several inverted actions may be on screen, one per card. Do not put an `ApprovalBar` over an open queue.
- It stops at `column-width`. On the phone it is the whole screen; on the desktop it sits beside the roster.

Props: `agentName`, `count*`, `emptyText`, `emptyTitle`, `subtitle`, `title` · Slots: `#default`

### ReviewCard

One decision prepared by an agent, built to be approved, edited or rejected in about ten seconds.

- **The title is the decision, as a question**: "Send reply to Luca about Thursday?" Not "New email".
- **One line of why** in `why`, with the `source` linked so the person can check it: "He asked to move the demo; you're free at 15:00."
- **Show what will happen, not the whole document**: the default slot is the exact text it will send, or a `DiffBlock` of what changes.
- **Approve · Edit · Reject**, always in that order from right to left, with key hints ↵, E, R. Approve is the only primary on the card. `approveLabel` may say what Approve does ("Approve and send").
- **Risk routing**: `risk="low"` tells the person this kind can run on its own next time; `risk="high"` says it will always ask. Anything that spends money, sends to someone new or deletes data is high.
- After a decision the card collapses to one line with Undo for a few seconds. Rejecting should ask for a short reason, which the agent learns from.
- Stack cards in an `ink-queue` (gap `space-6`), newest decision first. Never more than one card's actions in focus at a time.
- Don't use a coloured left border, an icon per kind, or a second primary button.
- `v-model:status` holds `open`, `approved` or `rejected`. `@approve`, `@reject` and `@edit` say which button was pressed.

Props: `agent*`, `approveLabel`, `kind`, `risk`, `source`, `time`, `title*`, `why` · Models: `v-model:status` · Events: `@approve`, `@edit`, `@reject` · Slots: `#default`

### ApprovalBar

The decision for whatever is open, docked at the bottom of the view: what will happen, then Reject, Edit and Approve.

- Use it when one piece of prepared work fills the screen (a diff, a document, a draft) and its buttons would otherwise scroll away. In a list of cards, the cards carry their own actions.
- `title` repeats the decision as the card asked it. `meta` is short context: size of the change and the position in the queue.
- The three actions are fixed and in this order: Reject (ghost, R), Edit (secondary, E), Approve (primary, Enter). Rename them with `rejectLabel`, `editLabel` and `approveLabel` so the verb says what happens: "Approve and merge".
- It is the one inverted action of the view. It floats, so it takes `surface-raised` and `shadow-float`.
- `busy` disables all three while the action runs. When the answer moves the person on and the work leaves the screen, confirm the result with a `Toast` that offers Undo. When the work stays open, its result shows on the work itself.
- It emits `@approve`, `@edit` and `@reject`. `busy` turns the three buttons off while the answer is carried out.

Props: `approveLabel`, `busy`, `editLabel`, `label`, `meta`, `rejectLabel`, `title*` · Events: `@approve`, `@edit`, `@reject`

### BriefCard

The brief: what the assistant prepared and what it needs from you, as short labelled lists for a screen, the desk display or a thermal printer.

- Sections in this order: **Decide** (marked `needs`, so its count inverts), **Prepared**, **Today**. Leave a section out when it is empty.
- Items are one line each. Times are 24-hour, with tabular numbers ("09:30"). Lead with the person or thing, then the action: "Luca: demo moved to Thursday 15:00".
- `variant="print"` forces the light theme in pure black on white, sets everything in Geist Mono at 384px (58mm paper), turns every grey into `ink` and draws dashed rules, so the brief survives a 1-bit thermal printer.
- The kicker is the occasion and date: "Morning brief · Wed 3 Dec". The title is the one-sentence summary: "2 decisions, then a quiet morning."
- Print only when something is worth paper: a morning brief, an incident summary. Never print a novelty.

Props: `footer`, `kicker`, `sections*`, `title*`, `variant`

### BrowserHandoff

The waiting screen while the person finishes something only they can do, such as signing in, approving a login on their phone or solving a check, in another window.

- The working avatar is the progress indicator: no spinner, no progress bar.
- The avatar follows the pointer: while it waits for you, it watches what you do. On a touch screen it glances at each tap, then lets go. Set `:follow="false"` to turn this off; under reduced motion it holds still.
- Title says where to go ("Continue in your browser", "Approve on your phone"); the text says what happens next ("This window updates by itself").
- Actions are always the same three, in this order: Reopen link (secondary), Copy link (ghost), Cancel (ghost).
- `note` handles the common failure in one sentence: "Wrong browser? Copy the link and open it where you're signed in."
- The agent never sees or stores the person's credentials. Say so in the note when the hand-off is for a sensitive account.
- It emits `@reopen`, `@copy` and `@cancel`.

Props: `agentName`, `follow`, `note`, `state`, `text`, `title` · Events: `@cancel`, `@copy`, `@reopen`

## Editor

Monaco in Ink, from its own path, `@cela/design/editor`, so a page that shows no code never loads it. The app depends on `monaco-editor` (an optional peer, 0.57) and builds with Vite, which bundles Monaco's workers. Monaco loads on the first editor that mounts, takes Ink's `code-*` colours and follows `data-theme` on `<html>`.

```ts
import { CodeEditor, DiffEditor } from "@cela/design/editor";
```

### CodeEditor

Text a person edits as text: a rule, a config file, a prompt, any file shown to be changed.

- `v-model` is the text and `label` is its spoken name. `path` names the file so Monaco picks the language; `language` sets one outright.
- It is as tall as its lines, up to `maxLines` (24), then scrolls. `fill` takes the parent's height instead.
- Ink's mono at 13/20, line numbers, no minimap, no ruler, and long lines wrap.
- The `editor` it exposes is Monaco's own, for an app that adds more (comments, blame, its own keys).
- Don't use it to show code that nobody edits: that is `DiffBlock` or a code block in a message.

Props: `fill`, `label*`, `language`, `maxLines`, `path`, `readonly` · v-model: the text

### DiffEditor

A change you decide on, line by line: what an agent wrote into a file, or what an ask rewrote in a rule.

- `original` is the text before; `v-model` is the text after, and the new side is the one you can type in.
- Each change carries a pill with Accept (check) and Reject (x). Accept takes the new lines, Reject puts the old ones back; either way the change leaves the diff and `@hunk` says which. The `#hunk` slot replaces the pill.
- Two panes where there is room, about 720px. Narrower, or with `inline`, it is one column, the old lines above the new. A sheet or a card is usually inline.
- `compact` folds the lines no change touches, keeping three around each change. `readonly` drops typing and the pills.
- The colours are `diff-add-bg` and `diff-remove-bg`, the same as `DiffBlock`.

Props: `compact`, `fill`, `inline`, `label*`, `language`, `maxLines`, `original*`, `path`, `readonly` · v-model: the text after · Slots: `#hunk` · Events: `@hunk`
