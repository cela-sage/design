import type { LanguageRegistration } from "shiki/types";

// CSS's own grammar reads on past the end of an at-rule it doesn't know, so one `@apply` loses the colours after it.
export const TAILWIND = {
  injectTo: ["source.css", "text.html.vue", "source.svelte", "source.astro", "text.html.basic"],
  injectionSelector: "L:source.css -comment -string",
  name: "tailwind",
  patterns: [
    {
      begin: "(?i)(@)(apply|config|custom-variant|plugin|reference|source|tailwind|theme|utility|variant)\\b",
      beginCaptures: { "0": { name: "keyword.control.at-rule.css" } },
      end: "(?=[;{}])",
      name: "meta.at-rule.tailwind.css",
      patterns: [{ match: "\"[^\"]*\"|'[^']*'", name: "string.quoted.css" }],
    },
  ],
  repository: {},
  scopeName: "source.css.tailwind",
} satisfies LanguageRegistration;
