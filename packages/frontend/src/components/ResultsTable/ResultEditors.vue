<script setup lang="ts">
import type { EditorView } from "@codemirror/view";
import Splitter from "primevue/splitter";
import SplitterPanel from "primevue/splitterpanel";
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

import type { FrontendSDK } from "@/types";

defineOptions({ name: "RaceResultEditors" });

// eslint-disable-next-line design/no-legacy-token -- Caido's embedded editors read this variable for their background
const editorSurface = { "--c-bg-subtle": "var(--color-surface-page)" };

const { sdk, requestRaw, responseRaw } = defineProps<{
  sdk: FrontendSDK;
  requestRaw: string;
  responseRaw: string;
}>();

const requestHost = ref<HTMLDivElement>();
const responseHost = ref<HTMLDivElement>();
let requestView: EditorView | undefined;
let responseView: EditorView | undefined;

function setContent(view: EditorView | undefined, content: string): void {
  if (view === undefined) {
    return;
  }
  if (view.state.doc.toString() === content) {
    return;
  }
  view.dispatch({
    changes: { from: 0, to: view.state.doc.length, insert: content },
  });
}

onMounted(() => {
  if (requestHost.value !== undefined) {
    const editor = sdk.ui.httpRequestEditor();
    requestHost.value.appendChild(editor.getElement());
    requestView = editor.getEditorView();
    setContent(requestView, requestRaw);
  }
  if (responseHost.value !== undefined) {
    const editor = sdk.ui.httpResponseEditor();
    responseHost.value.appendChild(editor.getElement());
    responseView = editor.getEditorView();
    setContent(responseView, responseRaw);
  }
});

watch(
  () => requestRaw,
  (value) => setContent(requestView, value),
);
watch(
  () => responseRaw,
  (value) => setContent(responseView, value),
);

function release(view: EditorView | undefined): void {
  try {
    view?.destroy();
  } catch {
    return;
  }
}

onBeforeUnmount(() => {
  release(requestView);
  release(responseView);
  requestHost.value?.replaceChildren();
  responseHost.value?.replaceChildren();
  requestView = undefined;
  responseView = undefined;
});
</script>

<template>
  <Splitter
    class="h-full min-h-0 border-0! [&_[data-pc-section=gutter]]:bg-surface-page!"
    :style="editorSurface"
  >
    <SplitterPanel :size="50" :min-size="20" class="min-h-0 overflow-hidden">
      <div
        ref="requestHost"
        class="flex h-full min-h-0 flex-col overflow-hidden [&>*]:min-h-0 [&>*]:flex-1 [&>*]:overflow-hidden"
      />
    </SplitterPanel>
    <SplitterPanel :size="50" :min-size="20" class="min-h-0 overflow-hidden">
      <div
        ref="responseHost"
        class="flex h-full min-h-0 flex-col overflow-hidden [&>*]:min-h-0 [&>*]:flex-1 [&>*]:overflow-hidden"
      />
    </SplitterPanel>
  </Splitter>
</template>
