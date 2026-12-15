<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '@/types/content'
import { useLocale } from '@/composables/useLocale'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ project: Project; large?: boolean }>()
const { loc } = useLocale()

/** Stable hue per project, kept within the violet/blue/teal range of the palette. */
const hue = computed(() => {
  let hash = 0
  for (const ch of props.project.slug) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0
  return 190 + (hash % 90)
})
</script>

<template>
  <div class="cover" :class="{ 'cover--large': large }" :style="{ '--hue': hue }">
    <img
      v-if="project.image"
      :src="project.image"
      :alt="loc(project.title)"
      class="cover__img"
      loading="lazy"
    />
    <div v-else class="cover__generated" aria-hidden="true">
      <span v-for="tech in project.stack.slice(0, 3)" :key="tech" class="cover__tech mono">
        {{ tech }}
      </span>
      <AppIcon v-if="project.confidential" name="lock" class="cover__lock" :size="16" />
    </div>
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  aspect-ratio: 16 / 7;
  overflow: hidden;
  border-bottom: 1px solid var(--border);
  background:
    radial-gradient(circle at 15% 20%, hsl(var(--hue) 70% 60% / 0.28), transparent 55%),
    radial-gradient(circle at 85% 90%, hsl(calc(var(--hue) + 40) 70% 60% / 0.22), transparent 50%),
    var(--bg-subtle);
}

.cover--large {
  aspect-ratio: auto;
  height: clamp(120px, 18vw, 200px);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--border) 1px, transparent 1px),
    linear-gradient(90deg, var(--border) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: linear-gradient(to bottom, rgb(0 0 0 / 0.5), transparent 85%);
  opacity: 0.6;
  pointer-events: none;
}

.cover__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: relative;
  z-index: 1;
}

.cover__generated {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: var(--space-2);
  padding: var(--space-4);
}

.cover__tech {
  font-size: 0.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--bg) 70%, transparent);
  border: 1px solid var(--border);
  color: var(--text-heading);
  backdrop-filter: blur(4px);
}

.cover__lock {
  position: absolute;
  top: var(--space-4);
  right: var(--space-4);
  color: var(--text-muted);
}
</style>
