<script setup lang="ts">
defineProps<{ label: string; active?: boolean }>()
</script>

<template>
  <span class="tag mono" :class="{ 'tag--active': active }">{{ label }}</span>
</template>

<style scoped>
.tag {
  display: inline-block;
  padding: 0.15rem 0.55rem;
  font-size: 0.75rem;
  line-height: 1.6;
  border-radius: 999px;
  color: var(--text-muted);
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  white-space: nowrap;
}

.tag--active {
  color: var(--accent);
  background: var(--accent-soft);
  border-color: color-mix(in srgb, var(--accent) 40%, transparent);
}
</style>
