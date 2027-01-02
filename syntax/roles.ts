import type { ThemeRegistration } from "shiki/types";

interface Role {
  color: string;
  scopes: string[];
}

const SCRIPTS = ["ts", "tsx", "js", "jsx"];
const NAMES = [
  "variable.other.constant",
  "variable.other.constant.object",
  "variable.other.object",
  "variable.other.readwrite",
  "variable.other.readwrite.alias",
];

const ROLES = {
  text: {
    color: "ink",
    scopes: [
      "keyword.operator",
      "markup.list",
      "meta.brace",
      "meta.embedded",
      "meta.template.expression",
      "punctuation.definition.template-expression",
      "punctuation.section.embedded",
      "storage.type.function.arrow",
      "string.unquoted.argument.shell",
      "string.unquoted.plain",
      "support.type.property-name.css",
      "support.type.property-name.media",
      "support.type.vendored.property-name",
      "variable",
      "variable.object.property",
      "variable.other.member",
      "variable.other.object.property",
      "variable.other.property",
    ],
  },
  name: { color: "ink", scopes: SCRIPTS.flatMap((script) => NAMES.map((name) => `${name}.${script}`)) },
  quiet: { color: "ink-tertiary", scopes: ["punctuation.definition.tag"] },
  comment: {
    color: "code-comment",
    scopes: [
      "comment",
      "markup.quote",
      "string.quoted.docstring",
      "string.quoted.docstring punctuation.definition.string",
    ],
  },
  keyword: {
    color: "code-keyword",
    scopes: [
      "entity.name.section",
      "entity.name.tag",
      "keyword",
      "keyword.operator.expression",
      "keyword.operator.logical.python",
      "keyword.operator.new",
      "keyword.operator.word",
      "markup.heading",
      "storage",
      "support.class.component",
      "variable.language",
      "variable.parameter.function.language.special.self",
    ],
  },
  string: {
    color: "code-string",
    scopes: [
      "attribute.value",
      "constant.other.symbol",
      "markup.inline.raw",
      "markup.inserted",
      "punctuation.definition.string",
      "storage.type.string.python",
      "string",
      "support.constant.color",
      "support.constant.font-name",
      "support.constant.property-value",
    ],
  },
  number: {
    color: "code-number",
    scopes: [
      "constant",
      "constant.character.escape",
      "constant.language",
      "constant.numeric",
      "keyword.other.unit",
      "string.regexp",
      "string.regexp keyword",
      "string.regexp punctuation.definition.string",
    ],
  },
  function: {
    color: "code-function",
    scopes: [
      "entity.name.command",
      "entity.name.function",
      "entity.name.tag.yaml",
      "entity.other.attribute-name",
      "keyword.other.definition.ini",
      "markup.underline.link",
      "meta.decorator",
      "meta.diff.header",
      "meta.function-call.generic.python",
      "punctuation.attribute-shorthand",
      "punctuation.definition.decorator",
      "support.function",
      "support.type.property-name",
      "variable.function",
      "variable.other.key.toml",
    ],
  },
  type: {
    color: "code-type",
    scopes: [
      "entity.name.namespace",
      "entity.name.type",
      "entity.other.inherited-class",
      "storage.modifier.import.java",
      "storage.type.annotation",
      "storage.type.boolean",
      "storage.type.built-in",
      "storage.type.byte",
      "storage.type.error",
      "storage.type.generic.java",
      "storage.type.java",
      "storage.type.numeric",
      "storage.type.object",
      "storage.type.primitive",
      "storage.type.rune",
      "storage.type.string",
      "support.class",
      "support.type",
    ],
  },
  error: { color: "code-error", scopes: ["invalid.illegal", "markup.deleted"] },
} satisfies Record<string, Role>;

export type SyntaxRole = keyof typeof ROLES;

const names = Object.keys(ROLES).filter((name): name is SyntaxRole => name in ROLES);

// A grammar's tokens come back as colours alone, so each role is a colour of its own, and its Ink colour comes after.
const codeOf = (role: SyntaxRole): string => `#${(names.indexOf(role) + 1).toString(16).padStart(6, "0")}`;
const byCode = new Map(names.map((role) => [codeOf(role), role]));

const THEME = {
  bg: "#ffffff",
  fg: codeOf("text"),
  name: "ink",
  settings: [
    { settings: { background: "#ffffff", foreground: codeOf("text") } },
    ...names.map((role) => ({ scope: ROLES[role].scopes, settings: { foreground: codeOf(role) } })),
    { scope: ["markup.bold"], settings: { fontStyle: "bold" } },
    { scope: ["markup.italic"], settings: { fontStyle: "italic" } },
  ],
  type: "dark",
} satisfies ThemeRegistration;

const colorOf = (role: SyntaxRole): string => ROLES[role].color;
const roleOf = (code: string | undefined): SyntaxRole => byCode.get(code?.toLowerCase() ?? "") ?? "text";

export const SyntaxRoles = { THEME, colorOf, names, roleOf };
