<script lang="ts" setup>
import theme from "../../css/theme.css?raw";
import tokenCss from "../../css/tokens.css?raw";

interface Token {
  dark: string;
  light: string;
  name: string;
  utilities: string[];
}

interface Group {
  caption: string;
  match: (name: string) => boolean;
  title: string;
}

const declarations = (selectors: string[]): Map<string, string> => {
  const found = new Map<string, string>();
  for (const css of [tokenCss, theme]) {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
    for (const rule of sheet.cssRules) {
      if (!(rule instanceof CSSStyleRule)) continue;
      if (!rule.selectorText.split(",").some((one) => selectors.includes(one.trim()))) continue;
      for (const property of rule.style) found.set(property.slice(2), rule.style.getPropertyValue(property).trim());
    }
  }
  return found;
};

const light = declarations([":root", ':root[data-theme="light"]']);
const dark = declarations([':root[data-theme="dark"]']);

const utilities = new Map<string, string[]>();
for (const [, utility, token] of theme.matchAll(/--color-([\w-]+):\s*var\(--([\w-]+)\)/g)) {
  utilities.set(token, [...(utilities.get(token) ?? []), utility]);
}

const tokens: Token[] = [...light]
  .filter(([, value]) => !value.includes("var(") && CSS.supports("color", value))
  .map(([name, value]) => ({ dark: dark.get(name) ?? value, light: value, name, utilities: utilities.get(name) ?? [] }));

const startsWithAny =
  (...prefixes: string[]) =>
  (name: string): boolean =>
    prefixes.some((prefix) => name.startsWith(prefix));

const GROUPS: Group[] = [
  {
    caption: "The ground and what sits on it. Canvas is the page, raised is anything lifted off it, sunken is a well or a pressed track.",
    match: (name) => ["canvas", "raised", "sunken"].includes(name),
    title: "Surfaces",
  },
  {
    caption: "Text in descending contrast, so a smaller step pairs with a lighter ink instead of a new grey. Nothing goes below subtle.",
    match: (name) => ["ink", "muted", "subtle"].includes(name),
    title: "Ink",
  },
  {
    caption: "Border is the hairline that separates, border-strong is the edge on hover and active.",
    match: startsWithAny("border"),
    title: "Borders",
  },
  {
    caption: "Primary is the brand and every primary action, deep carries chip and link text and soft is its tint. Secondary is the ink block.",
    match: startsWithAny("primary", "secondary", "accent", "on-secondary"),
    title: "Brand",
  },
  {
    caption: "Each status has a solid for dots and bars and a soft tint for badges and banners, with the status colour as the text on its tint.",
    match: startsWithAny("success", "warning", "error", "info", "on-status"),
    title: "Status",
  },
  {
    caption: "The frosted and liquid glass recipes, translucent on purpose, so each one reads only over what sits behind it.",
    match: startsWithAny("glass"),
    title: "Glass",
  },
];

const grouped = GROUPS.map((group) => ({ ...group, tokens: tokens.filter((t) => group.match(t.name)) }));
const rest = tokens.filter((t) => !GROUPS.some((group) => group.match(t.name)));
const groups = rest.length
  ? [...grouped, { caption: "In the palette but in none of the groups above.", title: "Other", tokens: rest }]
  : grouped;

const ground = { dark: dark.get("canvas"), light: light.get("canvas") };
const over = (value: string, base?: string): string => `linear-gradient(${value}, ${value}), ${base}`;
</script>

<template>
  <div class="flex max-w-6xl flex-col gap-10 pb-12">
    <header class="flex flex-col gap-3">
      <h1 class="typo-heading-xl text-fg">Color</h1>
      <p class="typo-body-md text-muted border-primary/40 max-w-3xl border-l-2 pl-3">
        Never hardcode a colour. Every token here is read from css/tokens.css and css/theme.css, the large swatch
        follows the toolbar theme and the strip under it puts the light value beside the dark one.
      </p>
    </header>

    <section v-for="group in groups" :key="group.title" class="flex flex-col gap-4">
      <div class="flex flex-col gap-1.5">
        <h2 class="typo-eyebrow text-subtle">{{ group.title }}</h2>
        <p class="typo-body-md text-muted max-w-3xl">{{ group.caption }}</p>
      </div>
      <div class="grid grid-cols-4 gap-4">
        <div v-for="t in group.tokens" :key="t.name" class="border-border overflow-hidden rounded-xl border">
          <div :style="{ background: `var(--${t.name})` }" class="h-16" />
          <div class="flex h-4">
            <div :style="{ background: over(t.light, ground.light) }" class="flex-1" />
            <div :style="{ background: over(t.dark, ground.dark) }" class="flex-1" />
          </div>
          <div class="bg-raised flex flex-col gap-1 p-3">
            <code class="typo-body-strong text-fg">--{{ t.name }}</code>
            <span v-if="t.utilities.length" class="typo-meta text-muted">{{ t.utilities.join(", ") }}</span>
            <code class="typo-mono-micro text-subtle">{{ t.light }}</code>
            <code class="typo-mono-micro text-subtle">{{ t.dark }}</code>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
