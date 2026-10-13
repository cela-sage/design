# design-sync notes for @cela/design

- **Tokens-and-styles sync, by choice.** The components are Vue and Claude Design renders React, so `entry.ts` is an empty module and the converter takes its tokens-only path. Designs get the stylesheet and `conventions.md`; nothing lands on `window.CelaDesign`. Shipping the real components would mean mounting each Vue component inside a React wrapper, which was weighed and deferred.
- **The stylesheet is compiled here, not shipped raw.** `css/index.css` is Tailwind 4 source (`@utility`, `@apply`, `@theme inline`), so `buildCmd` compiles `.design-sync/tailwind.css` into `.design-sync/.cache/cela.css`, which `cssEntry` points at. Run `buildCmd` before the converter on every sync.
- **`tailwind.css` is the agent's whole class vocabulary.** Claude Design runs no Tailwind, so a class missing from its `@source inline()` lists renders unstyled. A class added to `conventions.md` goes into those lists in the same change, and the name check below catches a miss.
- **Converter deps install with pnpm, not npm:** `cd .ds-sync && pnpm add esbuild ts-morph @types/react react react-dom @tailwindcss/cli@<design's tailwindcss version> @fontsource/plus-jakarta-sans @fontsource/dm-mono`, after writing `{"name":"ds-sync-deps","private":true}` to `.ds-sync/package.json`. Keep `@tailwindcss/cli` on the same version as `node_modules/tailwindcss`.
- **Fonts come from Fontsource**, the same families and weights the apps load from Google Fonts: Plus Jakarta Sans 300 to 800 and DM Mono 300, 300 italic and 400. `extraFonts` reads them from `.ds-sync/node_modules`, so they exist only after the install above.
- **Run with `--no-render-check`.** the user owns visual checks and a tokens-only bundle has no component cards to render.
- **Pass `--node-modules .ds-sync/node_modules --entry .design-sync/entry.ts`.** The package is Vue, so its own `node_modules` has no React and the build stops at `react not found under --node-modules`; the converter install above is where React lives.
- **Checking the header's names:** extract every class and token in `conventions.md` and grep each one in `ds-bundle/_ds_bundle.css` as `.<escaped-name>` or `--<token>:`. Only prose words and prefixes such as `bg-` may come back missing.

## Known render warns

- `[FONT_MISSING] "SF Pro Text", "Cascadia Code"`: fallbacks in `--sans` and `--mono` behind the shipped Plus Jakarta Sans and DM Mono, so they never load.
- `[RENDER_SKIPPED]`: deliberate, see above.

## Re-sync risks

- `conventions.md` describes the components' looks by hand (Chip, IconButton, Segmented, TextInput, Popover, MenuItem, Toast, StateMessage, Avatar, Island). A restyle in `components/*.vue` leaves it stale until someone edits it, and nothing flags the drift.
- The safelist in `tailwind.css` is fixed. A new token in `theme.css` or a new `@utility` reaches designs only once it is added there.
- The generated README body still calls the package a React library with components on `window.CelaDesign`. The header overrides it in words, so keep that paragraph.
- Fontsource versions float with each fresh install.
