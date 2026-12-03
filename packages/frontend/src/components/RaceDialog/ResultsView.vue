<script setup lang="ts">
import Button from "primevue/button";
import ProgressBar from "primevue/progressbar";
import type { RaceRunSummary } from "shared";
import { computed } from "vue";

import { ResultsTable } from "@/components/ResultsTable";
import type { ResultRow } from "@/services/types";
import type { FrontendSDK } from "@/types";
import { statusCodeSummary, timingRange } from "@/utils/format";

defineOptions({ name: "RaceResultsView" });

const { sdk, rows, summary, error, running } = defineProps<{
  sdk: FrontendSDK;
  rows: ResultRow[];
  summary: RaceRunSummary | undefined;
  error: string | undefined;
  running: boolean;
}>();
const emit = defineEmits<{ stop: []; again: []; history: [] }>();

const responded = computed(
  () => rows.filter((row) => row.status !== undefined).length,
);
const total = computed(() => rows.length);
const percent = computed(() =>
  total.value === 0 ? 0 : Math.round((responded.value / total.value) * 100),
);

const outcome = computed(() => {
  switch (summary?.status) {
    case "cancelled":
      return "Cancelled";
    case "partial":
      return "Incomplete";
    case "failed":
      return "Failed, no request got a response";
    default:
      return "Completed";
  }
});
const outcomeClass = computed(() => {
  switch (summary?.status) {
    case "completed":
      return "text-fg-success";
    case "cancelled":
      return "text-fg-default";
    case "failed":
      return "text-fg-danger";
    default:
      return "text-fg-warn";
  }
});
</script>

<template>
  <div class="flex flex-col gap-3 h-full min-h-0">
    <div class="flex items-center gap-3 flex-shrink-0">
      <span
        v-if="running"
        class="flex items-center gap-2 text-caption text-fg-strong"
      >
        Running the burst
        <!-- eslint-disable design/no-inline-style -- staggers the three dots; Tailwind has no animation-delay scale -->
        <span class="flex items-center gap-1">
          <span class="h-1 w-1 animate-pulse rounded-full bg-fill-neutral" />
          <span
            class="h-1 w-1 animate-pulse rounded-full bg-fill-neutral"
            style="animation-delay: 200ms"
          />
          <span
            class="h-1 w-1 animate-pulse rounded-full bg-fill-neutral"
            style="animation-delay: 400ms"
          />
        </span>
        <!-- eslint-enable design/no-inline-style -->
      </span>
      <span v-else-if="error !== undefined" class="text-caption text-fg-danger">
        {{ error }}
      </span>
      <span v-else :class="['text-caption', outcomeClass]">
        {{ outcome }}
      </span>
      <span
        v-if="!running && summary !== undefined && summary.completedCount > 0"
        class="text-caption text-fg-muted"
      >
        {{ statusCodeSummary(summary.codeCounts) }} |
        {{ timingRange(summary.minMs, summary.maxMs) }}
      </span>
      <span class="ml-auto font-mono text-caption text-fg-muted">
        {{ responded }}/{{ total }} responded
      </span>
    </div>

    <ProgressBar
      v-if="running"
      :value="percent"
      :show-value="false"
      class="h-1 flex-shrink-0"
    />

    <div class="flex-1 min-h-0">
      <ResultsTable :sdk="sdk" :rows="rows" :running="running" />
    </div>

    <div class="flex justify-end gap-2 flex-shrink-0">
      <Button
        v-if="running"
        label="Stop"
        severity="danger"
        outlined
        @click="emit('stop')"
      />
      <template v-else>
        <Button
          label="Open in history"
          severity="contrast"
          outlined
          @click="emit('history')"
        />
        <Button label="Run again" @click="emit('again')" />
      </template>
    </div>
  </div>
</template>
