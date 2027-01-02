import { bundledLanguagesInfo } from "shiki/langs";

const BY_ENDING: Record<string, string> = {
  axaml: "xml",
  bzl: "python",
  cc: "cpp",
  cfg: "ini",
  cljc: "clojure",
  cljs: "clojure",
  "code-workspace": "jsonc",
  command: "shellscript",
  conf: "ini",
  cshtml: "razor",
  csproj: "xml",
  cxx: "cpp",
  edn: "clojure",
  el: "emacs-lisp",
  entitlements: "xml",
  env: "dotenv",
  ex: "elixir",
  exs: "elixir",
  frag: "glsl",
  fsi: "fsharp",
  fsx: "fsharp",
  gemspec: "ruby",
  geojson: "json",
  gradle: "groovy",
  h: "c",
  hh: "cpp",
  hpp: "cpp",
  hrl: "erlang",
  htm: "html",
  hxx: "cpp",
  ino: "cpp",
  ipynb: "json",
  j2: "jinja",
  ksh: "shellscript",
  m: "objective-c",
  map: "json",
  mk: "make",
  ml: "ocaml",
  mli: "ocaml",
  mm: "objective-cpp",
  njk: "jinja",
  patch: "diff",
  pcss: "postcss",
  pl: "perl",
  plist: "xml",
  pm: "perl",
  podspec: "ruby",
  props: "xml",
  psm1: "powershell",
  pyi: "python",
  rake: "ruby",
  rkt: "racket",
  s: "asm",
  sbt: "scala",
  scm: "scheme",
  service: "systemd",
  sol: "solidity",
  storyboard: "xml",
  svg: "xml",
  tex: "latex",
  vert: "glsl",
  webmanifest: "json",
  xaml: "xml",
  xib: "xml",
  xsd: "xml",
};

const BY_NAME: Record<string, string> = {
  ".babelrc": "jsonc",
  ".bashrc": "shellscript",
  ".dockerignore": "ini",
  ".editorconfig": "ini",
  ".envrc": "shellscript",
  ".eslintrc": "jsonc",
  ".gitattributes": "ini",
  ".gitconfig": "ini",
  ".gitignore": "ini",
  ".npmrc": "ini",
  ".prettierignore": "ini",
  ".prettierrc": "jsonc",
  ".profile": "shellscript",
  ".zprofile": "shellscript",
  ".zshenv": "shellscript",
  ".zshrc": "shellscript",
  brewfile: "ruby",
  "bun.lock": "jsonc",
  "cargo.lock": "toml",
  "cmakelists.txt": "cmake",
  codeowners: "codeowners",
  "composer.lock": "json",
  containerfile: "docker",
  "deno.lock": "json",
  fastfile: "ruby",
  "flake.lock": "json",
  gemfile: "ruby",
  jenkinsfile: "groovy",
  justfile: "just",
  makefile: "make",
  "nginx.conf": "nginx",
  pipfile: "toml",
  podfile: "ruby",
  "poetry.lock": "toml",
  rakefile: "ruby",
  "uv.lock": "toml",
  vagrantfile: "ruby",
  "yarn.lock": "yaml",
};

const BY_START: Record<string, string> = {
  ".env": "dotenv",
  dockerfile: "docker",
  jsconfig: "jsonc",
  tsconfig: "jsonc",
};

const byName = new Map(
  bundledLanguagesInfo.flatMap((one) => [one.id, ...(one.aliases ?? [])].map((name) => [name, one])),
);

const idOf = (name: string): string | undefined => {
  const key = name.toLowerCase();
  return byName.get(key)?.id ?? BY_ENDING[key];
};

const ofPath = (path: string): string | undefined => {
  const name = path.split("/").at(-1)?.toLowerCase() ?? "";
  const start = Object.keys(BY_START).find((begin) => name.startsWith(begin)) ?? "";
  return BY_NAME[name] ?? BY_START[start] ?? idOf(name.split(".").slice(1).at(-1) ?? "");
};

const ids = bundledLanguagesInfo.map((one) => one.id);

export const SyntaxLanguages = { byName, idOf, ids, ofPath };
