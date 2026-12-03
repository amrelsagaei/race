import { syntaxHighlighting } from "@codemirror/language";
import type { Extension } from "@codemirror/state";
import { EditorView } from "@codemirror/view";

import { tokenHighlightStyle } from "./highlight";

type Sizing = {
  height?: string;
  maxHeight?: string;
  minContentHeight?: string;
};

export function editorTheme(sizing: Sizing): Extension[] {
  return [
    EditorView.theme({
      "&": {
        fontSize: "13px",
        backgroundColor: "transparent",
        ...(sizing.height === undefined ? {} : { height: sizing.height }),
        ...(sizing.maxHeight === undefined
          ? {}
          : { maxHeight: sizing.maxHeight }),
      },
      "&.cm-editor.cm-focused": { outline: "none" },
      ".cm-scroller": { overflow: "auto" },
      ".cm-content": {
        fontFamily: "ui-monospace, monospace",
        ...(sizing.minContentHeight === undefined
          ? {}
          : { minHeight: sizing.minContentHeight }),
      },
      ".cm-gutters": { backgroundColor: "transparent", border: "none" },
    }),
    syntaxHighlighting(tokenHighlightStyle),
  ];
}
