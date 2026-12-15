<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLocale } from '@/composables/useLocale'
import { allTechnologies, minorRepos, projects } from '@/data'
import type { ProjectKind } from '@/types/content'
import ProjectCard from '@/components/ProjectCard.vue'
import TechTag from '@/components/TechTag.vue'
import AppIcon from '@/components/AppIcon.vue'

const { t, loc } = useLocale()
const route = useRoute()
const router = useRouter()

const kinds: ProjectKind[] = ['pro', 'perso', 'school']

// Filters live in the query string so they can be shared and survive navigation.
const kind = computed(() => {
  const value = route.query.kind
  return kinds.includes(value as ProjectKind) ? (value as ProjectKind) : null
})
const tech = computed(() => {
  const value = route.query.tech
  return typeof value === 'string' && allTechnologies.includes(value) ? value : null
})

function setFilter(key: 'kind' | 'tech', value: string | null) {
  const query = { ...route.query }
  if (value) query[key] = value
  else delete query[key]
  router.replace({ query })
}

// Only technologies shared by several projects are shown by default, plus the selected one.
const techCounts = new Map(allTechnologies.map((name) => [name, projects.filter((p) => p.stack.includes(name)).length]))
const showAllTech = ref(false)
const visibleTech = computed(() =>
  showAllTech.value
    ? allTechnologies
    : allTechnologies.filter((name) => (techCounts.get(name) ?? 0) > 1 || name === tech.value),
)
const hiddenTechCount = allTechnologies.filter((name) => (techCounts.get(name) ?? 0) <= 1).length

const countByKind = computed(() =>
  Object.fromEntries(kinds.map((k) => [k, projects.filter((p) => p.kind === k).length])),
)

const filtered = computed(() =>
  projects.filter(
    (p) => (!kind.value || p.kind === kind.value) && (!tech.value || p.stack.includes(tech.value)),
  ),
)
</script>

<template>
  <div class="page container">
    <h1 class="page__title">{{ t.projects.title }}</h1>
    <p class="page__lead">{{ t.projects.lead }}</p>

    <div class="filters">
      <div class="filters__row" role="group" :aria-label="t.projects.filterKind">
        <button
          class="chip"
          :class="{ 'chip--active': !kind }"
          :aria-pressed="!kind"
          @click="setFilter('kind', null)"
        >
          {{ t.projects.all }} <span class="chip__count mono">{{ projects.length }}</span>
        </button>
        <button
          v-for="k in kinds"
          :key="k"
          class="chip"
          :class="{ 'chip--active': kind === k }"
          :aria-pressed="kind === k"
          @click="setFilter('kind', kind === k ? null : k)"
        >
          {{ t.projects.kind[k] }} <span class="chip__count mono">{{ countByKind[k] }}</span>
        </button>
      </div>

      <div class="filters__row filters__row--tech" role="group" :aria-label="t.projects.filterTech">
        <span class="filters__label mono">{{ t.projects.filterTech }}</span>
        <button
          v-for="name in visibleTech"
          :key="name"
          class="tech-btn"
          :aria-pressed="tech === name"
          @click="setFilter('tech', tech === name ? null : name)"
        >
          <TechTag :label="name" :active="tech === name" />
        </button>
        <button v-if="hiddenTechCount" class="more-tech mono" :aria-expanded="showAllTech" @click="showAllTech = !showAllTech">
          {{ showAllTech ? t.projects.lessTech : `+${hiddenTechCount} ${t.projects.moreTech}` }}
        </button>
      </div>
    </div>

    <div v-if="filtered.length" class="grid">
      <ProjectCard v-for="project in filtered" :key="project.slug" :project="project" :highlight-tech="tech" />
    </div>
    <div v-else class="empty card">
      <p>{{ t.projects.empty }}</p>
      <button class="btn btn--ghost btn--sm" @click="router.replace({ query: {} })">
        {{ t.projects.reset }}
      </button>
    </div>

    <section class="others" aria-labelledby="others-title">
      <h2 id="others-title" class="others__title">{{ t.projects.others }}</h2>
      <p class="muted">{{ t.projects.othersLead }}</p>
      <ul class="others__list">
        <li v-for="repo in minorRepos" :key="repo.name" class="others__item">
          <a :href="repo.url" target="_blank" rel="noopener" class="others__link mono">
            {{ repo.name }}
            <AppIcon name="external" :size="13" />
            <span class="sr-only">{{ t.a11y.external }}</span>
          </a>
          <span class="muted">{{ loc(repo.description) }}</span>
          <span class="others__stack mono">{{ repo.stack.join(' · ') }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.filters {
  display: grid;
  gap: var(--space-4);
  margin-bottom: var(--space-8);
}

.filters__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}

.filters__label {
  font-size: 0.75rem;
  color: var(--text-dim);
  margin-right: var(--space-2);
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  font-size: 0.875rem;
  color: var(--text-muted);
  transition:
    border-color 0.15s,
    color 0.15s,
    background-color 0.15s;
}

.chip:hover {
  color: var(--text-heading);
  border-color: var(--text-dim);
}

.chip--active {
  color: var(--accent-contrast);
  background: var(--accent);
  border-color: var(--accent);
}

.chip--active:hover {
  color: var(--accent-contrast);
  border-color: var(--accent);
}

.chip__count {
  font-size: 0.7rem;
  opacity: 0.75;
}

.tech-btn {
  border-radius: 999px;
}

.tech-btn:hover :deep(.tag) {
  color: var(--text-heading);
  border-color: var(--border-strong);
}

.more-tech {
  font-size: 0.75rem;
  color: var(--accent);
  padding: 0.15rem 0.4rem;
}

.more-tech:hover {
  text-decoration: underline;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: var(--space-6);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-12);
  color: var(--text-muted);
}

.others {
  margin-top: var(--space-24);
}

.others__title {
  font-size: 1.35rem;
  margin-bottom: var(--space-2);
}

.others__list {
  margin-top: var(--space-6);
  border-top: 1px solid var(--border);
}

.others__item {
  display: grid;
  grid-template-columns: minmax(200px, 1fr) 2fr auto;
  gap: var(--space-4);
  align-items: baseline;
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--border);
  font-size: 0.9rem;
}

.others__link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
}

.others__stack {
  font-size: 0.75rem;
  color: var(--text-dim);
}

@media (max-width: 700px) {
  .others__item {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }
}
</style>
