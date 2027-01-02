# @cela/design

**Ink, for Vue.** Ink is the design system of [Sidecar](https://github.com/cela-sage/sidecar), the macOS app that runs many Claude Code agents as a team. It holds the tokens, the components, the icons, the agents' faces and the motion.

This repository is `cela-sage/design`, and an app installs it as `github:cela-sage/design`. Every component is on show at [design.madong.me](https://design.madong.me).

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

**The editor.** `CodeEditor` and `DiffEditor` are Monaco in Ink, from `@cela/design/editor`, so the few megabytes of Monaco stay out of every page that shows no code. The app adds `monaco-editor` and `shiki` itself.

**Code in colour.** `await Syntax.html({ language: "vue", text })` from `@cela/design/syntax` gives the text as HTML in Ink's code colours, with VS Code's grammars, and the editor above reads code the same way. For a text that grows while it is shown, `const read = Syntax.reader("vue")` and then `await read(text)` reads only what changed. `language` is a name such as `ts` or a file's ending, and `Syntax.languageOf(path)` tells it from a file's name. Each grammar loads the first time it is asked for. The app adds `shiki` itself.

**Themes.** Dark is the default. Put `data-theme="light"` on `<html>`, or on any element to draw that subtree light, and `data-theme="dark"` to force a subtree dark.

**Your own layout.** Style the app's own markup with the same tokens, either as custom properties (`var(--surface)`, `var(--space-4)`) or, in a Tailwind app, as utilities:

```css
@import "tailwindcss";
@import "@cela/design/css";
@import "@cela/design/css/tailwind";
```

That gives `bg-surface`, `text-ink-secondary`, `border-line`, `rounded-lg`, `shadow-float` and `duration-quick`, and switches Tailwind's own palette off, so there is one set of colours. The type styles are classes, `ink-text-title`, `ink-text-body` and `ink-label`, and utilities too, so a scoped style can `@apply ink-text-body`, and so are `ink-breathe` and `ink-quote`.

**Tokens** live in `tokens.json`, which says what every one is for. `css/tokens.css` and the Swift package are generated from it.

## Components

Each one has a page in [Storybook](https://design.madong.me), with every prop documented.

**Actions**

- `Button`: A verb that does one thing.
- `IconButton`: A round control that carries one icon.
- `Chip`: A small pill you press to switch or filter: the project, a team, "Needs you".
- `Tag`: A named thing inside a sentence. It shows a name, and pressing it opens the thing.

**Status**

- `StatePill`: The fixed vocabulary of agent state as a small label: Needs you, Failed, Working, Thinking, Blocked, Done, Idle.
- `StateMark`: A state as one mark at the end of a row, without its word, in a fixed column so the marks line up.
- `Badge`: A small rectangle you read and never press: where a ticket stands, what a check found, what an action will do. `hue` ties it to a line or a face in the same view.
- `AgentAvatar`: An agent's face: a flat coloured silhouette with two large eyes that sit on an implied sphere.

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

**Overlays**

- `Modal`: A question that stops the person before something they can't take back, such as a push or a delete. It is always the same size, so its buttons never move.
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
- `Attachment`: A thing a message brings that opens when you press it: a file, a pull request, a ticket, a link, an agent.
- `Quote`: Words someone said before, over what is said about them now: a thin line on the left and quieter text.
- `Reaction`: One emoji under a message, with how many put it there and who.
- `BoardCard`: A ticket on the board: its title, its team, and the one line that says where it stands.

**Sidecar, the work**

- `ToolCall`: One thing an agent did with a tool: what kind, on what, how it went and how long it took.
- `Timeline`: What happened on a task, in order: a time, who, what, and how each step stands.
- `TerminalBlock`: A command an agent ran and what came back: the command, its exit status, how long it took, and the tail of the output.
- `FileIcon`: A file's own icon, told from its name: its language, its tool or what it holds. Or a folder's.
- `FileList`: The files an agent changed, with what happened to each and how much.
- `DiffBlock`: What an agent changed in one file: line numbers, a + or - sign and a row tint, in Geist Mono.
- `Table`: Rows compared on the same points, with hairlines between rows, grey column names and a label column in weight 500.
- `LineChart`: One thing that fills up over time, such as how much of a limit is used, drawn small under its name.

**Assistant**

- `ReviewQueue`: The home screen of the assistant: how many decisions are waiting, then one review card for each, or the Chief of Staff with nothing to ask.
- `ReviewCard`: One decision prepared by an agent, to approve, edit or reject.
- `ApprovalBar`: The decision for whatever is open, docked at the bottom of the view: what will happen, then Reject, Edit and Approve.
- `BriefCard`: The brief: what the assistant prepared and what it needs from you, as short labelled lists for a screen, the desk display or a thermal printer.
- `BrowserHandoff`: The waiting screen while the person finishes something only they can do, such as signing in, approving a login on their phone or solving a check, in another window.

Also exported: `Clock` (runs or sets a scene's clock: `Clock.run`, `Clock.at`, `Clock.frame`), `Cues` (a cue's timing as style, its classes, and `Cues.stagger`), `Space` (`Space.move`, which takes the window from one state to the next, and `Space.flow`, which moves only the ink), the type `Drawing`, `Icon` and `ICONS` (the built-in glyphs), `Agent` (the agent type, its trait types such as `Agent.State` and `Agent.Rank`, and `Agent.LABEL` and `Agent.face`), `useScrollEdge` (whether a scroller has more before its start and past its end), `useSeenOnce` (whether an element has been on screen yet, for what loads only then), `IconName`, `IconPath` and each component's item types.

**Swift.** `CelaDesign` gives a SwiftUI app the same tokens as `Palette`, `Space`, `Radius`, `Size`, `Motion` and `Typo`, with every colour switching between light and dark on its own. The app bundles Geist and Geist Mono.

```swift
.package(path: "../../node_modules/@cela/design")
```

## From a checkout

```bash
pnpm install
pnpm story:dev
```

That opens Storybook at `http://localhost:6007`. `pnpm gen` writes `css/tokens.css`, `css/tailwind.css` and the Swift tokens from `tokens.json`.

## Licence

The code is MIT, as [LICENSE](./LICENSE) says. The agents' faces, the characters Chief of Staff and Sprout, and Sidecar's name and logo are all rights reserved, and [BRAND.md](./BRAND.md) says what you can do with them.

`FileIcon`'s drawings are JetBrains' file icons, Copyright 2000-2026 JetBrains s.r.o. and contributors, under the [Apache License 2.0](./licenses/Apache-2.0.txt), and for what those lack, the icons VS Code ships, [Seti UI](https://github.com/jesseweed/seti-ui), Copyright (c) 2014 Jesse Weed, under the [MIT License](./licenses/MIT-seti-ui.txt). What neither has comes from [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), Copyright (c) 2025 Material Extensions, under the [MIT License](./licenses/MIT-material-icon-theme.txt). [The notice](./licenses/NOTICE.txt) says what comes from where. An app that ships them ships the `licenses` folder too.
