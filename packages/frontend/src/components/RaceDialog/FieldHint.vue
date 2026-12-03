<script setup lang="ts">
import { ref } from "vue";

defineOptions({ name: "RaceFieldHint" });

const { text } = defineProps<{ text: string }>();

const open = ref(false);
</script>

<template>
  <span class="relative inline-flex items-center">
    <i
      class="fas fa-circle-info cursor-help text-fg-subtle hover:text-fg-default"
      tabindex="0"
      @mouseenter="open = true"
      @mouseleave="open = false"
      @focus="open = true"
      @blur="open = false"
    />
    <span
      v-if="open"
      class="absolute left-4 top-5 z-floating w-64 rounded border border-line-subtle bg-surface-raised p-2 text-caption font-regular normal-case text-fg-strong shadow-lg"
    >
      {{ text }}
    </span>
  </span>
</template>
