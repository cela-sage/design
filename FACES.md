# Faces

Every agent's face is a flat silhouette with two large eyes. Who the agent is decides the rest:

| Who | What it looks like |
| --- | --- |
| Chief of Staff | The tile, pale, always the same |
| The lead of a project | The seedling, a low tile with two leaves, in the main colour of the project's logo |
| An aide | The sprout, a smaller tile with one leaf, in the colour of whoever split it off |
| The lead of a domain | One piece with its job: it is the padlock or the piggy bank, or it wears the headset or the hard hat |
| The lead of a team | One of 24 plain heads with a `flag` planted in it |
| Everyone else | One of eleven plain shapes with nothing on, told apart by shape and eyes |

A domain has one colour, and everyone in it wears that colour. No two domains share one. No two leads of a project look alike either, so an outline alone says who it is.

```vue
<AgentAvatar name="Rae" rank="project" color="#76b900" />
<AgentAvatar name="Blair" rank="lead" color="pink" eyes="tall" wear="megaphone" />
<AgentAvatar name="Ona" rank="lead" color="pink" shape="cloud" wear="flag" />
<AgentAvatar name="Nova" color="pink" />
```

Storybook shows every drawing, head, shape, pair of eyes and colour under Status, AgentAvatar.

## A lead and its job

`wear` takes the name of a drawing Ink has, or a drawing of your own as its markup:

```vue
<AgentAvatar
  name="Marina"
  rank="lead"
  wear='<path d="M1 17C1 9.6 7 5.6 15 5.6C22.4 5.6 27.6 9 29.4 14.4L35 9.8Q36.4 9 36.2 10.6L34.8 17.6L36.2 24.6Q36.4 26.2 35 25.4L29.4 20.8C27.6 26.6 22.4 30.4 15 30.4C7 30.4 1 25 1 17Z" fill="body" eyes="17"/><path d="M9.6 7C10.6 .6 15.4 -3.4 22 -3Q23.4 -2.8 22.8 -1.6C21.6 1 21.8 4 23.6 8.2C19 5.8 14 5.4 9.6 7Z"/>'
/>
```

The markup is `path`, `circle`, `ellipse`, `rect`, `polygon` and `line` with numbers and at most a `rotate`, so a drawing written by a model is safe to show. Its fills and strokes are four words, and anything else is left out:

- `body` is the head, one `path` in the agent's own colour. Its `eyes` says how far down the eyes sit. The face is cut off at its edge and the state's ring follows it.
- `object` is the rest of the thing, half way from the body's colour to `ink`.
- `detail` is a darker shade, for what is inside the thing.
- `none`.

Everything but the body lies over the eyes, so a glance goes under the brim of a hat or behind a lens. A drawing without a body stands on top of the head that `shape` names, which is how `flag` and `bulb` work. `InkAvatar.parts(wear)` returns what is kept and `InkAvatar.head(shape, wear)` the head it makes, in the browser or in Node, so an app can check a drawing before it saves it.

## Drawing one

The body stands in 32 by 32 units, and the rest may reach from x -4 to 36 and from y -7 to 33.

1. The two are one piece. Either the thing is worn, so it wraps the head the way a hat, a headset or a pair of glasses does, or the head is the thing: the roof sits on the walls, the shackle goes into the lock. Nothing balances on top.
2. Cover the lead's name and its eyes, and it is still known by its outline alone. Draw it the way a road sign shows it, from the side everyone knows.
3. The body holds the widest eyes. It is filled from x 4.5 to 27.5 and for 5.5 units above and below its `eyes`, which sit between y 13 and 22. At their height it is best as wide as x 2 to 30 with nothing over it, because the eyes slide to the side when the lead looks around.
4. Most of the picture is the body. The object is one or two big parts of it, and it meets the body along a wide edge, not at a point.
5. No part and no gap is thinner than 2, and no detail thinner than 1.4. Two to eight elements in all, and up to three kinds of detail.
6. Nothing reads as a mouth or a second pair of eyes: no short line under the eyes, no two round holes side by side.
7. No letters and no logos, but for the one sign that names a thing, such as `$` on a money bag. A leaf is the seedling's and the sprout's, a flag and a bulb are a team lead's.
8. Look at it at 28px, asleep and awake, in both themes, before you keep it.

To add one to the set, put it in `objects` in `utils/ink-avatar.js`, keys in alphabetical order.

## The plain heads

`bell`, `bowl`, `bucket`, `bun`, `capsule`, `cloud`, `club`, `cog`, `crest`, `dome`, `flower`, `gem`, `ghost`, `leaf`, `nut`, `orb`, `peak`, `plus`, `puck`, `slant`, `spool`, `star`, `stool` and `wedge`. A team's lead has one of them, and so does a domain's lead until its drawing is there. Without a `shape` a lead gets one by its name.

A head says in its `wear` how far a flag moves, right and down, to stand on its top. To add one, put its path in `silhouettes` and its name in the roles' `lead`:

1. It fills the 32 units across and starts between y 4 and 6, so there is room above it.
2. It is told from every other head by its outline alone, at 20px and in one colour. Change its sides, its foot or its corners by a lot. A slightly rounder one is the same head.
3. It holds the widest eyes, `band`, 23 across.
