<script setup lang="ts">
import type { Project } from '@/types/content'
import { useLocale } from '@/composables/useLocale'
import ProjectCover from './ProjectCover.vue'
import TechTag from './TechTag.vue'
import AppIcon from './AppIcon.vue'

defineProps<{ project: Project; highlightTech?: string | null }>()
const { t, loc, formatPeriod } = useLocale()
</script>

<template>
  <article class="project card">
    <ProjectCover :project="project" />
    <div class="project__body">
      <p class="project__meta mono">
        <span class="project__kind" :class="`project__kind--${project.kind}`">{{ t.projects.kind[project.kind] }}</span>
        <span>{{ formatPeriod(project.period) }}</span>
        <span v-if="project.company">· {{ project.company }}</span>
      </p>
      <h3 class="project__title">
        <router-link :to="`/projects/${project.slug}`" class="project__link">
          {{ loc(project.title) }}
        </router-link>
      </h3>
      <p class="project__summary">{{ loc(project.summary) }}</p>
      <ul class="project__stack">
        <li v-for="tech in project.stack.slice(0, 6)" :key="tech">
          <TechTag :label="tech" :active="tech === highlightTech" />
        </li>
        <li v-if="project.stack.length > 6">
          <TechTag :label="`+${project.stack.length - 6}`" />
        </li>
      </ul>
      <div class="project__footer">
        <span class="project__more">
          {{ t.projects.details }}
          <AppIcon name="arrow-right" :size="15" />
        </span>
        <a
          v-if="project.links.github"
          :href="project.links.github"
          target="_blank"
          rel="noopener"
          class="project__gh"
          :aria-label="`${t.projects.source} — ${loc(project.title)} ${t.a11y.external}`"
        >
          <AppIcon name="github" />
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition:
    border-color 0.2s,
    transform 0.2s var(--ease),
    box-shadow 0.2s;
}

.project:hover,
.project:focus-within {
  border-color: var(--border-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.project__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-6);
  flex: 1;
}

.project__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.75rem;
  color: var(--text-dim);
}

.project__kind {
  padding: 0.05rem 0.45rem;
  border-radius: 4px;
  font-weight: 600;
  color: var(--accent);
  background: var(--accent-soft);
}

.project__title {
  font-size: 1.15rem;
}

/* Whole card is clickable through the title link; the GitHub link stays above it. */
.project__link {
  color: inherit;
}

.project__link::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
}

.project__link:focus-visible {
  outline: none;
}

.project:has(.project__link:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.project__summary {
  color: var(--text-muted);
  font-size: 0.925rem;
}

.project__stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.project__footer {
  margin-top: auto;
  padding-top: var(--space-2);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.project__more {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: 0.875rem;
  font-weight: 550;
  color: var(--accent);
}

.project__gh {
  position: relative;
  z-index: 2;
  color: var(--text-muted);
}

.project__gh:hover {
  color: var(--text-heading);
}
</style>
