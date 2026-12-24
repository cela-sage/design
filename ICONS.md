# Icons

Ink's icons are its own, one path each, and are **drawn on demand**: one is drawn when a screen needs it, never ahead of time, so the set holds only what is in use. There is no icon library behind it.

Use one through an `icon` prop, or the `Icon` component for anything else:

```vue
<IconButton icon="search" label="Search" />
<Icon name="folder" />
```

Storybook shows the whole set under Foundations, Icons.

An icon drawn for one thing alone, such as a project's own face, stays out of the set. `Icon` takes its path in place of a name, and `draws` has it draw itself in once, as it is made:

```vue
<Icon draws name="M8 2.5a5.5 5.5 0 1 1 0 11a5.5 5.5 0 1 1 0-11zM8 5v3l2 1.5" />
```

## When a screen needs one that is not here

1. Ask whether it needs an icon at all. An icon appears only where it replaces a word, and a button whose label already says it has none.
2. Draw it by the rules under Iconography in the README: one line on a 16px grid, an 11px live area, points on half pixels, round corners, the glyph people already know.
3. Add it to Ink first, then to `utils/icons.ts` here, keeping the keys in alphabetical order. `IconName` follows by itself.

The `ink-icons` skill in [.claude/skills/ink-icons](./.claude/skills/ink-icons/SKILL.md) holds these steps in full, with the sheet that checks a drawing on the grid. Claude Code loads it by itself in this repository, so asking for an icon is enough.

## Coming from Lucide

Each Lucide icon Sidecar imported is listed here with its Ink icon, and six have none on purpose. Swap `<Check />` for `<Icon name="check" />`, or pass the name to the component's `icon` prop.

| Lucide | Ink |
|---|---|
| `AppWindow` | `appWindow` |
| `Archive` | `archive` |
| `ArchiveRestore` | `archiveRestore` |
| `ArrowLeft` | `arrowLeft` |
| `ArrowRight` | `arrowRight` |
| `ArrowUp` | `arrowUp` |
| `ArrowUpRight` | `arrowUpRight` |
| `Asterisk` | `asterisk` |
| `AtSign` | `atSign` |
| `Bell` | None. There is one count in one place, and no bell |
| `BellOff` | None. There is one count in one place, and no bell |
| `BookText` | `bookText` |
| `Bot` | None. Only agents have faces, so an agent is an `AgentAvatar` |
| `Bug` | `bug` |
| `Check` | `check` |
| `CheckCheck` | `checks` |
| `ChevronDown` | `chevronDown` |
| `ChevronLeft` | `chevronLeft` |
| `ChevronRight` | `chevronRight` |
| `ChevronUp` | `chevronUp` |
| `CircleAlert` | `circleAlert` |
| `CircleCheck` | `circleCheck` |
| `CircleDot` | `circleDot` |
| `ClipboardCheck` | `clipboardCheck` |
| `Clock` | `clock` |
| `CloudOff` | `cloudOff` |
| `Code` | `code` |
| `Coffee` | `coffee` |
| `Columns2` | `columns` |
| `Copy` | `copy` |
| `CornerDownRight` | `cornerDownRight` |
| `Cpu` | `cpu` |
| `CreditCard` | `creditCard` |
| `Download` | `download` |
| `Ellipsis` | `more` |
| `EllipsisVertical` | `moreVertical` |
| `Eraser` | `eraser` |
| `ExternalLink` | `external` |
| `Eye` | `eye` |
| `File` | `file` |
| `FileAudio` | `fileAudio` |
| `FileDiff` | `fileDiff` |
| `FileHeadphone` | `fileAudio` |
| `FileImage` | `fileImage` |
| `FilePen` | `filePen` |
| `FilePlus2` | `filePlus` |
| `FileText` | `fileText` |
| `FileVideo` | `fileVideo` |
| `FileVideoCamera` | `fileVideo` |
| `FingerprintPattern` | `fingerprint` |
| `Flag` | `flag` |
| `FoldVertical` | `foldVertical` |
| `Folder` | `folder` |
| `FolderOpen` | `folderOpen` |
| `FolderPlus` | `folderPlus` |
| `FolderTree` | `folderTree` |
| `Gauge` | `gauge` |
| `GitBranch` | `gitBranch` |
| `Globe` | `globe` |
| `GripVertical` | `grip` |
| `Hash` | `hash` |
| `Heart` | `heart` |
| `History` | `history` |
| `ImagePlus` | `imagePlus` |
| `KeyRound` | `key` |
| `Keyboard` | `keyboard` |
| `Layers` | `layers` |
| `LayoutPanelLeft` | `layoutPanelLeft` |
| `Leaf` | `leaf` |
| `Lightbulb` | `lightbulb` |
| `Link` | `link` |
| `Link2` | `link` |
| `ListChecks` | `listChecks` |
| `ListFilter` | `listFilter` |
| `ListTree` | `listTree` |
| `LoaderCircle` | None. The interface never spins, so a `StatusLine` says what is happening |
| `Lock` | `lock` |
| `LogIn` | `logIn` |
| `Maximize2` | `maximize` |
| `MessageSquare` | `message` |
| `MessageSquarePlus` | `messagePlus` |
| `MessageSquareText` | `messageText` |
| `Minimize2` | `minimize` |
| `Minus` | `minus` |
| `Moon` | `moon` |
| `Network` | `org` |
| `Palette` | `palette` |
| `PanelLeft` | `panelLeft` |
| `PanelRight` | `panelRight` |
| `Paperclip` | `paperclip` |
| `Pause` | `pause` |
| `Pencil` | `pencil` |
| `Plane` | `plane` |
| `Play` | `play` |
| `Plus` | `plus` |
| `Power` | `power` |
| `Redo2` | `redo` |
| `RefreshCw` | `refresh` |
| `RotateCcw` | `rotateCcw` |
| `RotateCw` | `rotateCw` |
| `Ruler` | `ruler` |
| `ScrollText` | `scroll` |
| `Search` | `search` |
| `Send` | `send` |
| `ShieldAlert` | `shieldAlert` |
| `SlidersHorizontal` | `sliders` |
| `Smile` | None. Only agents have faces |
| `SmilePlus` | None. Only agents have faces |
| `Square` | `stop` |
| `SquareDashedMousePointer` | `selectArea` |
| `SquareKanban` | `board` |
| `SquareTerminal` | `squareTerminal` |
| `Sun` | `sun` |
| `Terminal` | `terminal` |
| `TextAlignStart` | `textAlignStart` |
| `TextQuote` | `textQuote` |
| `TextWrap` | `textWrap` |
| `Ticket` | `ticket` |
| `Trash2` | `trash` |
| `TriangleAlert` | `triangleAlert` |
| `Undo2` | `undo` |
| `User` | `user` |
| `Users` | `users` |
| `Workflow` | `workflow` |
| `Wrench` | `wrench` |
| `X` | `x` |
| `Zap` | `zap` |

Three pairs share one icon, because they mean one thing: `FileAudio` and `FileHeadphone`, `FileVideo` and `FileVideoCamera`, `Link` and `Link2`.

Only in Ink: `commit`, `spark`.

## Six that Ink does not draw

Ink's rules argue against them, so a screen that used one is redesigned, never swapped one for one:

- `Bell`, `BellOff`: there is one count in one place, and no bell.
- `LoaderCircle`: the interface never spins. A `StatusLine` says what is happening.
- `Smile`, `SmilePlus`, `Bot`: only agents have faces.
