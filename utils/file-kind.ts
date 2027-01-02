import { OURS, THEIRS } from "./file-icons";

const SHAPES = { ...OURS, ...THEIRS };

type FileKind = keyof typeof SHAPES;

/** What a name ends in, without its first dot, so `test.ts` is told before `ts` and a whole name before both. */
const ENDINGS: Partial<Record<FileKind, readonly string[]>> = {
  archive: ["7z", "bz2", "gz", "jar", "rar", "tar", "tgz", "whl", "xz", "zip"],
  binary: ["bin", "db", "dll", "dylib", "exe", "node", "o", "so", "sqlite", "sqlite3", "wasm"],
  c: ["c", "h", "m"],
  config: ["cfg", "conf", "env", "env.example", "env.local", "env.production", "ini", "lock", "properties"],
  cplus: ["cc", "cpp", "cxx", "hh", "hpp", "mm"],
  csharp: ["cs"],
  css: ["css", "less", "pcss", "sass", "scss"],
  csv: ["csv", "numbers", "tsv", "xls", "xlsx"],
  diagram: ["drawio", "mermaid", "mmd", "puml"],
  docker: ["containerfile", "docker-compose.yaml", "docker-compose.yml", "dockerfile", "dockerignore"],
  editorConfig: ["editorconfig"],
  eslint: [
    "eslint.config.js",
    "eslint.config.mjs",
    "eslint.config.ts",
    "eslintignore",
    "eslintrc",
    "eslintrc.cjs",
    "eslintrc.js",
    "eslintrc.json",
  ],
  font: ["eot", "otf", "ttf", "woff", "woff2"],
  git: ["gitattributes", "gitignore", "gitkeep", "gitmodules"],
  go: ["go", "go.mod", "go.sum"],
  gradle: ["gradle", "gradle.kts"],
  graphql: ["gql", "graphql"],
  groovy: ["groovy"],
  html: ["htm", "html", "xhtml"],
  http: ["http", "rest"],
  image: [
    "apng",
    "avif",
    "bmp",
    "gif",
    "heic",
    "icns",
    "ico",
    "jpeg",
    "jpg",
    "png",
    "psd",
    "svg",
    "tif",
    "tiff",
    "webp",
  ],
  java: ["java"],
  javaScript: ["cjs", "js", "jsx", "mjs"],
  javaScriptTest: ["spec.js", "spec.jsx", "test.js", "test.jsx", "test.mjs"],
  json: ["json", "json5", "jsonc", "jsonl", "map", "webmanifest"],
  kotlin: ["kt", "kts"],
  markdown: ["markdown", "md", "mdx"],
  npm: ["npmignore", "npmrc"],
  packageJson: ["package-lock.json", "package.json"],
  patch: ["diff", "patch"],
  pdf: ["pdf"],
  perl: ["pl", "pm"],
  php: ["php"],
  prettier: ["prettier.config.js", "prettier.config.ts", "prettierignore", "prettierrc", "prettierrc.json"],
  python: ["py", "pyi"],
  ruby: ["gemfile", "rakefile", "rb"],
  rust: ["rs"],
  shell: ["bash", "bat", "envrc", "fish", "makefile", "ps1", "sh", "zsh"],
  sql: ["prisma", "sql"],
  stylelint: ["stylelintignore", "stylelintrc", "stylelintrc.json"],
  swift: ["swift"],
  terraform: ["tf", "tfvars"],
  text: ["license", "log", "readme", "rtf", "txt"],
  toml: ["toml"],
  typeScript: ["cts", "mts", "ts", "tsx"],
  typeScriptTest: ["spec.ts", "spec.tsx", "test.ts", "test.tsx"],
  vue: ["vue"],
  xml: ["plist", "xml", "xsd", "xsl"],
  yaml: ["yaml", "yml"],
};

const isKind = (name: string): name is FileKind => Object.hasOwn(SHAPES, name);

const KIND_OF = new Map(
  Object.entries(ENDINGS).flatMap(([kind, endings]) =>
    isKind(kind) ? endings.map((ending) => [ending, kind] as const) : [],
  ),
);

const of = (path: string): FileKind => {
  const parts = path
    .slice(path.lastIndexOf("/") + 1)
    .toLowerCase()
    .split(".");
  for (const at of parts.keys()) {
    const kind = KIND_OF.get(parts.slice(at).join("."));
    if (kind) return kind;
  }
  return "any";
};

export const FileKind = { SHAPES, of };
