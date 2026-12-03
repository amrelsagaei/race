<script setup lang="ts">
import ToggleSwitch from "primevue/toggleswitch";
import { computed } from "vue";

import { TRANSFORM_REFERENCE } from "./reference";
import ScriptEditor from "./ScriptEditor.vue";

defineOptions({ name: "RaceTransformPane" });

const model = defineModel<string>({ required: true });

const STARTER = "return input.raw;";

let stashed = "";

const enabled = computed(() => model.value.trim() !== "");
function onToggle(value: boolean): void {
  if (!value) {
    stashed = model.value;
    model.value = "";
    return;
  }
  model.value = stashed.trim() === "" ? STARTER : stashed;
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex items-center justify-between">
      <div>
        <label class="text-caption text-fg-strong">Enable transform</label>
        <p class="text-caption text-fg-muted">
          Applied to each request before it is sent
        </p>
      </div>
      <ToggleSwitch :model-value="enabled" @update:model-value="onToggle" />
    </div>

    <ScriptEditor v-model="model" />
    <p class="text-caption text-fg-muted">
      Return the raw request string for this index. Build it with
      forge(input.raw). Runs in a sandboxed worker.
    </p>
    <details class="text-caption">
      <summary class="cursor-pointer text-fg-muted hover:text-fg-default">
        Variables and helpers
      </summary>
      <div
        class="mt-2 flex select-text flex-col gap-1 rounded bg-surface-subtle p-3"
      >
        <div v-for="entry in TRANSFORM_REFERENCE" :key="entry.name">
          <code class="font-mono text-fg-primary">{{ entry.name }}</code>
          <span class="text-fg-default">: {{ entry.description }}</span>
        </div>
      </div>
    </details>
  </div>
</template>
