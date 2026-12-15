<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { findProject, projects } from '@/data'
import ProjectCover from '@/components/ProjectCover.vue'
import TechTag from '@/components/TechTag.vue'
import AppIcon from '@/components/AppIcon.vue'
import NotFound from './NotFound.vue'

const props = defineProps<{ slug: string }>()
const { t, loc, formatPeriod } = useLocale()

const project = computed(() => findProject(props.slug))


const neighbours = computed(() => {
  const index = projects.findIndex((p) => p.slug === props.slug)
  if (index < 0) return { prev: undefined, next: undefined }
  return { prev: projects[index - 1], next: projects[index + 1] }
})
</script>

<template>
  <NotFound v-if="!project" :message="t.projects.notFound" />
  <article v-else class="page container detail">
    <router-link to="/projects" class="detail__back">
      <AppIcon name="arrow-left" :size="16" />
      {{ t.projects.back }}
    </router-link>

    <header class="detail__header">
      <p class="detail__meta mono">
        <span class="detail__kind">{{ t.projects.kindLong[project.kind] }}</span>
        <span>{{ formatPeriod(project.period) }}</span>
        <span v-if="project.company">· {{ project.company }}</span>
      </p>
      <h1 class="page__title">{{ loc(project.title) }}</h1>
      <p class="detail__summary">{{ loc(project.summary) }}</p>
      <div v-if="project.links.github || project.links.demo" class="detail__links">
        <a v-if="project.links.demo" :href="project.links.demo" target="_blank" rel="noopener" class="btn btn--primary">
          <AppIcon name="external" :size="16" />
          {{ t.projects.demo }}
          <span class="sr-only">{{ t.a11y.external }}</span>
        </a>
        <a v-if="project.links.github" :href="project.links.github" target="_blank" rel="noopener" class="btn btn--ghost">
          <AppIcon name="github" :size="16" />
          {{ t.projects.source }}
          <span class="sr-only">{{ t.a11y.external }}</span>
        </a>
      </div>
    </header>

    <ProjectCover :project="project" large />

    <p v-if="project.confidential" class="detail__notice">
      <AppIcon name="lock" :size="16" />
      {{ t.projects.confidential }}
    </p>

    <div class="detail__layout">
      <div class="detail__main">
        <section v-if="project.context">
          <h2>{{ t.projects.context }}</h2>
          <p>{{ loc(project.context) }}</p>
        </section>
        <section>
          <h2>{{ t.projects.highlights }}</h2>
          <ul class="detail__highlights">
            <li v-for="(item, i) in loc(project.highlights)" :key="i">{{ item }}</li>
          </ul>
        </section>
      </div>

      <aside class="detail__aside">
        <div class="card detail__box">
          <h2 class="detail__box-title mono">{{ t.projects.role }}</h2>
          <p>{{ loc(project.role) }}</p>
        </div>
        <div class="card detail__box">
          <h2 class="detail__box-title mono">{{ t.projects.stack }}</h2>
          <ul class="detail__stack">
            <li v-for="tech in project.stack" :key="tech">
              <router-link :to="{ path: '/projects', query: { tech } }">
                <TechTag :label="tech" />
              </router-link>
            </li>
          </ul>
        </div>
      </aside>
    </div>

    <nav class="detail__nav" aria-label="Projects">
      <router-link v-if="neighbours.prev" :to="`/projects/${neighbours.prev.slug}`" class="detail__nav-link">
        <AppIcon name="arrow-left" :size="16" />
        {{ loc(neighbours.prev.title) }}
      </router-link>
      <span v-else />
      <router-link
        v-if="neighbours.next"
        :to="`/projects/${neighbours.next.slug}`"
        class="detail__nav-link detail__nav-link--next"
      >
        {{ loc(neighbours.next.title) }}
        <AppIcon name="arrow-right" :size="16" />
      </router-link>
    </nav>
  </article>
</template>

<style scoped>
.detail__back {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-bottom: var(--space-8);
}

.detail__back:hover {
  color: var(--accent);
}

.detail__header {
  margin-bottom: var(--space-8);
}

.detail__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  font-size: 0.8rem;
  color: var(--text-dim);
  margin-bottom: var(--space-3);
}

.detail__kind {
  color: var(--accent);
  font-weight: 600;
}

.detail__summary {
  font-size: 1.15rem;
  color: var(--text-muted);
  max-width: 65ch;
}

.detail__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.detail__notice {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  margin-top: var(--space-6);
  padding: var(--space-4);
  border-radius: var(--radius);
  background: var(--accent-soft);
  font-size: 0.9rem;
}

.detail__notice svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--accent);
}

.detail__layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: var(--space-12);
  margin-top: var(--space-12);
  align-items: start;
}

.detail__main {
  display: grid;
  gap: var(--space-8);
}

.detail__main h2 {
  font-size: 1.2rem;
  margin-bottom: var(--space-3);
}

.detail__highlights {
  display: grid;
  gap: var(--space-3);
}

.detail__highlights li {
  position: relative;
  padding-left: var(--space-6);
}

.detail__highlights li::before {
  content: '▹';
  position: absolute;
  left: 0;
  color: var(--accent);
}

.detail__aside {
  display: grid;
  gap: var(--space-4);
  position: sticky;
  top: calc(var(--nav-height) + var(--space-6));
}

.detail__box {
  padding: var(--space-6);
  font-size: 0.925rem;
}

.detail__box-title {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent);
  margin-bottom: var(--space-3);
}

.detail__stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.detail__stack a:hover :deep(.tag) {
  color: var(--accent);
  border-color: var(--accent);
}

.detail__nav {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-16);
  padding-top: var(--space-6);
  border-top: 1px solid var(--border);
}

.detail__nav-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.9rem;
}

.detail__nav-link--next {
  text-align: right;
}

@media (max-width: 860px) {
  .detail__layout {
    grid-template-columns: 1fr;
  }

  .detail__aside {
    position: static;
  }
}
</style>
