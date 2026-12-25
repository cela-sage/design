# Faces

Every agent's face is a flat silhouette with two large eyes. Who the agent is decides the rest:

| Who | What it looks like |
| --- | --- |
| Chief of Staff | The tile, pale, always the same |
| Its aides | The sprout, in the same colours |
| The lead of a domain | A low head that wears one thing for its job: a megaphone, a coin, a wrench |
| The lead of a team | The same head with a `flag` |
| Everyone else | One of eleven plain shapes with nothing on, told apart by shape and eyes |

A domain has one colour, and everyone in it wears that colour. No two domains share one.

```vue
<AgentAvatar name="Blair" rank="lead" color="pink" eyes="tall" wear="megaphone" />
<AgentAvatar name="Ona" rank="lead" color="pink" wear="flag" />
<AgentAvatar name="Nova" color="pink" />
```

Storybook shows every object, shape, pair of eyes and colour under Status, AgentAvatar.

## What a lead wears

`wear` takes the name of an object Ink has, or a drawing of your own as its markup:

```vue
<AgentAvatar
  name="Marina"
  rank="lead"
  wear='<path d="M4 10.4C7.4 5.2 15.6 3.4 21 8.8L27 4.2C28 3.6 28.8 4.4 28.4 5.4L26.4 10.4L28.4 15.4C28.8 16.4 28 17 27 16.6L21 12.2C15.6 17.4 7.4 15.6 4 10.4Z"/><circle cx="9.6" cy="9.2" r="1.4" fill="detail"/>'
/>
```

The markup is `path`, `circle`, `ellipse`, `rect`, `polygon` and `line` with numbers and at most a `rotate`, so a drawing written by a model is safe to show. Its fills and strokes are three words: `object`, the thing itself, half way from the body's colour to `ink`; `detail`, a darker shade inside it; and `none`. Anything else is left out. `InkAvatar.parts(wear)` returns what is kept, in the browser or in Node, so an app can check a drawing before it saves it.

## Drawing one

The canvas is 32 wide. The head is a box from y 14 to 37 with corners of 7, and its eyes sit between y 19 and 31.

1. The object stands on the head's top edge and goes 1 or 2 below it, so it never floats. It rises to between y 1 and 3, and is 12 to 22 wide.
2. It stays above y 17. Only a thing worn around the head, such as a headset, goes down its sides, between x -3 and 35.
3. It is one thing, the one people would put on the sign over the door, and it is known by its outline alone. Draw it the way a road sign shows it, from the side everyone knows.
4. No part and no gap is thinner than 2, and no detail thinner than 1.4. Two to six elements in all, with one to three details.
5. Nothing reads as a second face: no two holes or two round details side by side.
6. A plain circle or box gets the one sign that names it, such as `$` on a coin. Besides such a sign, no letters and no logos. A leaf is the sprout's and a flag is a team lead's.
7. Look at it at 28px, asleep and awake, in both themes, before you keep it.

To add one to the set, put it in `objects` in `utils/ink-avatar.js`, keys in alphabetical order.
