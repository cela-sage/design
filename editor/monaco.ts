import type * as MonacoApi from "monaco-editor";

import { EditorLanguages } from "./languages";
import { EditorTheme, type EditorThemeName } from "./theme";

let loading: Promise<typeof MonacoApi> | undefined;

const LINE_HEIGHT = 20;

const pageTheme = (): EditorThemeName =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

// Monaco holds one theme for every editor, so it follows <html data-theme> and a switch recolours open editors in place.
// Bracket pair colouring is a model option no editor option reaches, so each new model turns it off.
const load = (): Promise<typeof MonacoApi> => {
  loading ??= (async () => {
    const [monaco, editor, json, css, html, ts] = await Promise.all([
      import("monaco-editor"),
      import("monaco-editor/editor/editor.worker?worker"),
      import("monaco-editor/language/json/json.worker?worker"),
      import("monaco-editor/language/css/css.worker?worker"),
      import("monaco-editor/language/html/html.worker?worker"),
      import("monaco-editor/language/typescript/ts.worker?worker"),
    ]);
    const workers: Record<string, () => Worker> = {
      css: () => new css.default(),
      handlebars: () => new html.default(),
      html: () => new html.default(),
      javascript: () => new ts.default(),
      json: () => new json.default(),
      less: () => new css.default(),
      razor: () => new html.default(),
      scss: () => new css.default(),
      typescript: () => new ts.default(),
      ...Object.fromEntries(EditorLanguages.MARKUP.map((id) => [id, () => new html.default()])),
    };
    self.MonacoEnvironment = {
      getWorker: (_id: string, label: string): Worker => (workers[label] ?? (() => new editor.default()))(),
    };
    for (const defaults of [monaco.typescript.typescriptDefaults, monaco.typescript.javascriptDefaults]) {
      defaults.setDiagnosticsOptions({ noSemanticValidation: true, noSyntaxValidation: false });
    }
    monaco.json.jsonDefaults.setDiagnosticsOptions({ allowComments: true, trailingCommas: "ignore", validate: true });
    monaco.json.jsonDefaults.setModeConfiguration({ ...monaco.json.jsonDefaults.modeConfiguration, tokens: false });
    EditorLanguages.register(monaco);
    for (const theme of EditorTheme.THEMES) {
      monaco.editor.defineTheme(EditorTheme.nameOf(theme), EditorTheme.themeOf(theme));
    }
    const follow = (): void => monaco.editor.setTheme(EditorTheme.nameOf(pageTheme()));
    follow();
    new MutationObserver(follow).observe(document.documentElement, { attributeFilter: ["data-theme"] });
    monaco.editor.onDidCreateModel((model) =>
      model.updateOptions({
        bracketColorizationOptions: { enabled: false, independentColorPoolPerBracketType: false },
      }),
    );
    return monaco;
  })();
  return loading;
};

// Monaco measures its font once, so the family is read from Ink's token when an editor is made, never passed as var().
const optionsOf = (): MonacoApi.editor.IEditorOptions => ({
  automaticLayout: true,
  fixedOverflowWidgets: true,
  fontFamily: getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || undefined,
  fontSize: 13,
  lineHeight: LINE_HEIGHT,
  lineNumbersMinChars: 3,
  minimap: { enabled: false },
  overviewRulerLanes: 0,
  padding: { bottom: 12, top: 12 },
  renderLineHighlight: "line",
  scrollBeyondLastLine: false,
  scrollbar: { alwaysConsumeMouseWheel: false, horizontalScrollbarSize: 8, verticalScrollbarSize: 8 },
  stickyScroll: { enabled: false },
  wordWrap: "on",
});

export const Monaco = { LINE_HEIGHT, languageOf: EditorLanguages.ofPath, load, optionsOf };
