<script setup lang="ts">
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import Splitter from "primevue/splitter";
import SplitterPanel from "primevue/splitterpanel";
import { ref, watch } from "vue";

import ResultEditors from "./ResultEditors.vue";

import type { ResultRow } from "@/services/types";
import type { FrontendSDK } from "@/types";
import { formatSentAt } from "@/utils/format";

defineOptions({ name: "RaceResultsTable" });

const {
  sdk,
  rows,
  running = false,
} = defineProps<{
  sdk: FrontendSDK;
  rows: ResultRow[];
  running?: boolean;
}>();

const selected = ref<ResultRow>();
watch(
  () => rows,
  (rows) => {
    const current = selected.value;
    const match =
      current === undefined
        ? undefined
        : rows.find((row) => row.index === current.index);
    selected.value = match;
  },
  { immediate: true },
);

function selectRow(row: ResultRow | undefined): void {
  const empty =
    row?.requestRaw === "" && row.responseRaw === "" && row.error === undefined;
  if (!empty) selected.value = row;
}

type BodyRowOptions = { context?: { selected?: boolean; index?: number } };

const HOVER = "hover:bg-surface-hover";
const SKELETON = "block h-3 animate-pulse rounded bg-surface-hover";

function isPending(row: ResultRow): boolean {
  return (
    running === true && row.status === undefined && row.error === undefined
  );
}

function rowClass(context: BodyRowOptions["context"]): string {
  if (context?.selected === true) {
    return `cursor-pointer ${HOVER} bg-surface-selected!`;
  }
  const stripe =
    (context?.index ?? 0) % 2 === 0 ? "bg-surface-raised" : "bg-surface-subtle";
  return `cursor-pointer ${HOVER} ${stripe}`;
}

const tablePt = {
  table: { class: "w-full table-fixed border-separate border-spacing-0" },
  bodyRow: (options: BodyRowOptions) => ({ class: rowClass(options.context) }),
};

function statusCodeClass(code: number | undefined): string {
  if (code === undefined) {
    return "text-fg-muted";
  }
  if (code < 300) {
    return "text-fg-success";
  }
  if (code < 400) {
    return "text-fg-info";
  }
  if (code < 500) {
    return "text-fg-warn";
  }
  return "text-fg-danger";
}
</script>

<template>
  <Splitter
    layout="vertical"
    class="h-full min-h-0 border-0! [&>[data-pc-section=gutter]]:bg-surface-page!"
  >
    <SplitterPanel :size="42" :min-size="15" class="min-h-0 overflow-hidden">
      <div class="h-full min-h-0 overflow-auto">
        <DataTable
          :selection="selected"
          :value="rows"
          selection-mode="single"
          data-key="index"
          size="small"
          class="[&_th]:border-t-0!"
          :pt="tablePt"
          @update:selection="selectRow"
        >
          <Column field="index" header="#" class="w-16" />
          <Column header="Method" class="w-24">
            <template #body="{ data }">
              <span class="font-mono text-caption">{{ data.method }}</span>
            </template>
          </Column>
          <Column header="Path">
            <template #body="{ data }">
              <span
                class="block truncate font-mono text-caption"
                :title="data.path"
              >
                {{ data.path }}
              </span>
            </template>
          </Column>
          <Column header="Sent at" class="w-36">
            <template #body="{ data }">
              <span class="font-mono text-caption text-fg-muted">
                {{ formatSentAt(data.sentAt) }}
              </span>
            </template>
          </Column>
          <Column header="Status" class="w-20">
            <template #body="{ data }">
              <span
                v-if="data.status === undefined && data.error !== undefined"
                class="font-mono text-caption text-fg-danger"
                :title="data.error"
              >
                N/A
              </span>
              <span v-else-if="isPending(data)" :class="SKELETON" class="w-8" />
              <span
                v-else
                :class="[
                  'font-mono text-caption',
                  statusCodeClass(data.status),
                ]"
              >
                {{ data.status }}
              </span>
            </template>
          </Column>
          <Column header="Length" class="w-24">
            <template #body="{ data }">
              <span v-if="isPending(data)" :class="SKELETON" class="w-10" />
              <span v-else class="font-mono text-caption text-fg-muted">
                {{ data.length ?? "" }}
              </span>
            </template>
          </Column>
          <Column header="Time" class="w-24">
            <template #body="{ data }">
              <span v-if="isPending(data)" :class="SKELETON" class="w-12" />
              <span v-else class="font-mono text-caption text-fg-muted">
                {{
                  data.time !== undefined ? Math.round(data.time) + " ms" : ""
                }}
              </span>
            </template>
          </Column>
        </DataTable>
      </div>
    </SplitterPanel>
    <SplitterPanel :size="58" :min-size="20" class="min-h-0 overflow-hidden">
      <div
        v-if="selected === undefined"
        class="flex h-full flex-col items-center justify-center gap-2 text-fg-subtle"
      >
        <i class="fas fa-hand-pointer text-title" />
        <span class="text-caption">{{
          rows.length === 0 && running === true
            ? "Waiting for the first response"
            : "No request selected"
        }}</span>
      </div>
      <div v-else class="flex h-full min-h-0 flex-col">
        <div
          v-if="selected.error !== undefined"
          class="flex-shrink-0 bg-surface-danger px-3 py-1 font-mono text-caption text-fg-danger"
        >
          {{ selected.error }}
        </div>
        <div class="min-h-0 flex-1">
          <ResultEditors
            :sdk="sdk"
            :request-raw="selected.requestRaw"
            :response-raw="selected.responseRaw"
          />
        </div>
      </div>
    </SplitterPanel>
  </Splitter>
</template>
