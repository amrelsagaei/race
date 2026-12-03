<script setup lang="ts">
import Button from "primevue/button";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import type { RaceRunSummary } from "shared";

import { useRunList } from "./useRunList";

import { PageBody } from "@/components/PageBody";
import { PageHeader } from "@/components/PageHeader";
import {
  formatDate,
  runStatusLabel,
  statusClass,
  statusCodeSummary,
  strategyLabel,
  timingRange,
} from "@/utils/format";

defineOptions({ name: "RunList" });

const emit = defineEmits<{ open: [summary: RaceRunSummary] }>();

const { store, runningId, confirmDelete, confirmClear, cancelRun } =
  useRunList();
</script>

<template>
  <div class="h-full flex flex-col gap-1 min-h-0">
    <PageHeader>
      <div class="flex items-center justify-between">
        <div class="p-4">
          <h2 class="text-heading font-bold">Race</h2>
          <p class="text-caption text-fg-muted">
            Race condition runs and their captured results.
          </p>
        </div>
        <div class="flex items-center gap-2 px-4">
          <Button
            label="Refresh"
            icon="fas fa-rotate"
            size="small"
            @click="store.load"
          />
          <Button
            label="Clear all"
            icon="fas fa-trash"
            severity="danger"
            outlined
            size="small"
            :disabled="store.runs.length === 0"
            @click="confirmClear"
          />
        </div>
      </div>
    </PageHeader>

    <PageBody scroll>
      <div class="flex-1 min-h-0 overflow-auto">
        <div
          v-if="store.runs.length === 0"
          class="flex h-full flex-col items-center justify-center gap-2 p-6 text-fg-subtle"
        >
          <i class="fas fa-flag-checkered text-3xl" />
          <span>
            No race runs yet. Right-click a request and choose Race it.
          </span>
        </div>
        <DataTable
          v-else
          :value="store.runs"
          striped-rows
          size="small"
          data-key="id"
          class="[&_th]:border-t-0!"
          :pt="{ table: { class: 'w-full table-fixed' } }"
        >
          <Column header="Target">
            <template #body="{ data }">
              <div class="flex flex-col">
                <span class="font-medium text-fg-strong">
                  {{ data.label ?? data.target.host }}
                </span>
                <span class="text-caption text-fg-muted">
                  {{ data.target.host }}:{{ data.target.port }} ({{
                    data.requestCount
                  }}
                  x {{ data.groupCount }})
                </span>
              </div>
            </template>
          </Column>
          <Column header="Strategy" class="w-36">
            <template #body="{ data }">
              <span class="text-caption">{{
                strategyLabel(data.strategy)
              }}</span>
            </template>
          </Column>
          <Column header="Status" class="w-32">
            <template #body="{ data }">
              <span
                :class="[
                  'inline-flex items-center gap-1 rounded px-2 py-0.5 text-caption',
                  statusClass(data.status),
                ]"
              >
                <i
                  v-if="data.status === 'running'"
                  class="fas fa-spinner fa-spin"
                />
                {{ runStatusLabel(data.status) }}
              </span>
            </template>
          </Column>
          <Column header="Responses" class="w-28">
            <template #body="{ data }">
              <span class="font-mono text-caption">
                {{ data.completedCount }}/{{ data.entryCount }}
              </span>
            </template>
          </Column>
          <Column header="Codes">
            <template #body="{ data }">
              <span class="font-mono text-caption text-fg-default">
                {{ statusCodeSummary(data.codeCounts) }}
              </span>
            </template>
          </Column>
          <Column header="Timing" class="w-32">
            <template #body="{ data }">
              <span class="font-mono text-caption text-fg-default">
                {{ timingRange(data.minMs, data.maxMs) }}
              </span>
            </template>
          </Column>
          <Column header="Created" class="w-48">
            <template #body="{ data }">
              <span class="text-caption text-fg-muted">
                {{ formatDate(data.createdAt) }}
              </span>
            </template>
          </Column>
          <Column class="w-32">
            <template #body="{ data }">
              <div class="flex justify-end gap-1">
                <Button
                  v-if="data.id === runningId"
                  icon="fas fa-stop"
                  severity="danger"
                  text
                  size="small"
                  aria-label="Cancel run"
                  @click="cancelRun"
                />
                <Button
                  icon="fas fa-eye"
                  severity="contrast"
                  text
                  size="small"
                  aria-label="View run"
                  @click="emit('open', data)"
                />
                <Button
                  icon="fas fa-trash"
                  severity="danger"
                  text
                  size="small"
                  aria-label="Delete run"
                  @click="confirmDelete(data)"
                />
              </div>
            </template>
          </Column>
        </DataTable>
      </div>
    </PageBody>
  </div>
</template>
