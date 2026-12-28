# Faces

Every agent's face is a flat silhouette with two large eyes. Who the agent is decides the rest:

| Who | What it looks like |
| --- | --- |
| Chief of Staff | The tile, pale, always the same |
| The lead of a project | The seedling, a low tile in the main colour of the project's logo, white or black too, with two leaves one step greener |
| An aide | The sprout, a smaller tile with one leaf, in the colours of whoever split it off |
| The lead of a domain | The plant that does what its job does: a cactus for engineering, a sunflower for sales |
| The lead of a team | One of 24 plain heads with a `flag` planted in it |
| Everyone else | One of eleven plain shapes with nothing on, told apart by shape and eyes |

A domain has one colour, and everyone in it wears that colour. No two domains share one. No two leads of a project look alike either, so an outline alone says who it is.

```vue
<AgentAvatar name="Rae" rank="project" color="#76b900" />
<AgentAvatar name="Blair" rank="lead" color="pink" eyes="tall" wear="tulip" />
<AgentAvatar name="Ona" rank="lead" color="pink" shape="cloud" wear="flag" />
<AgentAvatar name="Nova" color="pink" />
```

Storybook shows every drawing, head, shape, pair of eyes and colour under Status, AgentAvatar.

## Whoever leads grows

Whoever leads a project or a domain is a plant, and everyone who works for them is a plain shape, so a head says who leads before a name does. A plant is soft, round and alive. It is somebody first and a job second, where a tool or a hat is only the job.

Three things make a lead's plant:

1. **It does what the job does.** Take what the job is for, in one verb, and find what grows that way. Security keeps things behind layers, so it is an artichoke. Data is rows of small things, so it is corn. A plant that only stands near the job, such as a coffee bean for an office, says nothing.
2. **It is one fat, soft shape with a face.** The eyes are `round` and wide open, or `tall` on the tulip and the strawberry. There are few lines inside, and what makes it that plant stands on its head or at its sides: a cap, a stalk, petals, arms.
3. **It wears at most one small thing, and only when the plant alone doesn't say it.** Glasses, a monocle, a bow tie, a headset. Two are a costume.

| Plant | Leads | Because it |
| --- | --- | --- |
| `cactus`, with glasses | Engineering | stands for years on little, and nobody leans on it by mistake |
| `mushroom` | Product | is the part people see of a lot that goes on below |
| `tulip` | Marketing | is what the whole field is seen by |
| `sunflower` | Sales | turns to whoever is there |
| `radish`, with a headset | Support | is ready before anything else in the garden |
| `pear`, with a beret | Design | is known by its line alone |
| `grapes` | Operations | is many that hang together, each in its place |
| `corn` | Data | is rows of small things that add up |
| `acorn`, with a monocle | Research | is small and has the whole tree in it |
| `onion` | Applied AI | is layer under layer |
| `tree` | Infrastructure | holds up all that stands on it |
| `artichoke` | Security | keeps its heart behind closed leaves |
| `pumpkin`, with a bow tie | Finance | is the harvest, weighed and counted |
| `fir` | Legal | keeps its shape in every season |
| `clover` | Career | is the luck you find by looking |
| `blueberry` | Studies | is food for the head |
| `carrot` | Writing | has a point, and has to be pulled out |
| `chestnut` | Money | is what you put by for the winter |
| `strawberry` | Health | is the sweet thing that is good for you |
| `houseplant` | Home | lives with you and wants a little water |
| `pineapple` | Travel | has come a long way |

A job that isn't here gets a plant of its own by the same three rules. A kitchen is run by a tomato, music by a beet with headphones on.

## A plant of your own

`wear` takes the name of a drawing Ink has, or a drawing of your own as its markup:

```vue
<AgentAvatar
  name="Marina"
  rank="lead"
  eyes="round"
  wear='<path d="M16 5.6C20 3.4 35 3 35 17.6C35 27.6 27 32.2 16 32.2C5 32.2 -3 27.6 -3 17.6C-3 3 12 3.4 16 5.6z" fill="body" eyes="18.6"/><path d="M16 2.6V-3.2Q16 -5.2 18.4 -5.6" fill="none" stroke="object" stroke-width="3.6" stroke-linecap="round"/><path d="M16 .4C18.4 2.2 21.6 2 27 .4Q29 0 28 1.8C26 5 23.4 6.4 21 7C21.2 8.8 20.8 10 19.4 11.4Q18.6 12.2 17.8 11.2L16 8.8L14.2 11.2Q13.4 12.2 12.6 11.4C11.2 10 10.8 8.8 11 7C8.6 6.4 6 5 4 1.8Q3 0 5 .4C10.4 2 13.6 2.2 16 .4Z" fill="object"/>'
/>
```

The markup is `path`, `circle`, `ellipse`, `rect`, `polygon` and `line` with numbers and at most a `rotate`, so a drawing written by a model is safe to show. Its fills and strokes are five words, and anything else is left out:

- `body` is the head, one `path` in the agent's own colour. Its `eyes` says how far down the eyes sit. The face is cut off at its edge and the state's ring follows it, so the outline goes on behind a cap that covers it. With `lenses="1"` it wears a monocle and with `lenses="2"` glasses, which stand on `round` eyes and turn with them.
- `object` is the rest of the plant and what it wears, half way from the body's colour to `ink`.
- `detail` is a darker shade, for what is on the plant: dots, seeds, a crease.
- `dark` is the colour around the pupils, for one small thing on the body, such as a bow tie. Off the body it is lost on a dark ground.
- `none`.

Everything but the body lies over the eyes, so a glance goes under the brim of a cap. A drawing without a body stands on top of the head that `shape` names, which is how `flag` and `bulb` work. `InkAvatar.parts(wear)` returns what is kept and `InkAvatar.head(shape, wear)` the head it makes, in the browser or in Node, so an app can check a drawing before it saves it.

## Drawing one

The body stands in 32 by 32 units, and the rest may reach from x -4 to 36 and from y -7 to 33.

1. It is one piece. A cap sits down on the body, a stalk goes into it, petals and leaves start behind its edge. Nothing balances on top.
2. Cover the lead's name and its eyes, and it is still known by its outline alone, in any of the twelve colours. If it could be a lump, a bowl or a drop, make what sticks out bigger or take another plant.
3. The body holds the widest eyes. It is filled from x 4.5 to 27.5 and for 5.5 units above and below its `eyes`, which sit between y 13 and 22. At their height it is best as wide as x 2 to 30 with nothing over it, because the eyes slide to the side when the lead looks around.
4. Fat beats true. Most of the picture is the body, wider than the plant really is, with round ends. The rest is one or two big parts that meet the body along a wide edge, not at a point.
5. No part and no gap is thinner than 2, and no detail thinner than 1.4. Two to eight elements in all, and one kind of detail.
6. Nothing reads as a mouth or a second pair of eyes: no short line in the middle under the eyes, no two round holes side by side. Seeds go around the edge or in three.
7. No letters and no logos. One or two bare leaves on a head are the sprout's and the seedling's, so leaves come in threes, in a pot or as something else. A flag and a bulb are a team lead's.
8. Look at it at 28px, asleep, awake and turned to the side, in both themes, before you keep it.

To add one to the set, put it in `objects` in `utils/ink-avatar.js`, keys in alphabetical order, and give it a row in the table above.

## The plain heads

`bell`, `bowl`, `bucket`, `bun`, `capsule`, `cloud`, `club`, `cog`, `crest`, `dome`, `flower`, `gem`, `ghost`, `leaf`, `nut`, `orb`, `peak`, `plus`, `puck`, `slant`, `spool`, `star`, `stool` and `wedge`. A team's lead has one of them, and so does a domain's lead until its plant is there. Without a `shape` a lead gets one by its name.

A head says in its `wear` how far a flag moves, right and down, to stand on its top. To add one, put its path in `silhouettes` and its name in the roles' `lead`:

1. It fills the 32 units across and starts between y 4 and 6, so there is room above it.
2. It is told from every other head by its outline alone, at 20px and in one colour. Change its sides, its foot or its corners by a lot. A slightly rounder one is the same head.
3. It holds the widest eyes, `band`, 23 across.
