<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import {
  education,
  experience,
  featuredProjects,
  findProject,
  profile,
  projectsUsing,
  skillGroups,
} from '@/data'
import SectionHeader from '@/components/SectionHeader.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import AppIcon from '@/components/AppIcon.vue'

const { t, loc, formatPeriod } = useLocale()

const experienceProjects = (slugs: string[]) =>
  slugs.map(findProject).filter((p) => p !== undefined)
</script>

<template>
  <!-- Hero -->
  <section class="hero container">
    <p class="eyebrow">{{ t.hero.greeting }}</p>
    <h1 class="hero__name">{{ profile.name }}</h1>
    <p class="hero__title">{{ loc(profile.title) }}</p>
    <p class="hero__tagline">{{ loc(profile.tagline) }}</p>
    <p class="hero__location mono">
      <AppIcon name="pin" :size="15" />
      {{ loc(profile.location) }}
      <template v-if="experience[0]"> · {{ experience[0].company }}</template>
    </p>
    <div class="hero__actions">
      <router-link to="/projects" class="btn btn--primary">
        {{ t.hero.seeProjects }}
        <AppIcon name="arrow-right" :size="16" />
      </router-link>
      <router-link to="/cv" class="btn btn--ghost">
        <AppIcon name="file" :size="16" />
        {{ t.hero.seeCv }}
      </router-link>
      <div class="hero__socials">
        <a :href="profile.githubUrl" target="_blank" rel="noopener" :aria-label="`GitHub ${t.a11y.external}`">
          <AppIcon name="github" :size="20" />
        </a>
        <a
          v-if="profile.linkedinUrl"
          :href="profile.linkedinUrl"
          target="_blank"
          rel="noopener"
          :aria-label="`LinkedIn ${t.a11y.external}`"
        >
          <AppIcon name="linkedin" :size="20" />
        </a>
      </div>
    </div>
  </section>

  <!-- About -->
  <section class="section container" aria-labelledby="about">
    <SectionHeader id="about" index="01" :title="t.sections.about" />
    <div v-reveal class="about">
      <p v-for="(paragraph, i) in loc(profile.bio)" :key="i">{{ paragraph }}</p>
    </div>
  </section>

  <!-- Experience -->
  <section class="section container" aria-labelledby="experience">
    <SectionHeader id="experience" index="02" :title="t.sections.experience" :lead="t.sections.experienceLead" />
    <ol class="timeline">
      <li v-for="job in experience" :key="job.id" v-reveal class="timeline__item" :class="{ 'is-todo': job.todo }">
        <p class="timeline__period mono">{{ formatPeriod(job.period) }}</p>
        <div class="timeline__content">
          <h3 class="timeline__title">
            {{ loc(job.role) }} <span class="timeline__org">· {{ job.company }}</span>
          </h3>
          <p class="timeline__place muted">{{ loc(job.location) }}</p>
          <p class="timeline__summary">{{ loc(job.summary) }}</p>
          <ul v-if="job.projects.length" class="timeline__projects">
            <li v-for="project in experienceProjects(job.projects)" :key="project.slug">
              <router-link :to="`/projects/${project.slug}`">
                <AppIcon name="arrow-right" :size="14" />
                {{ loc(project.title) }}
              </router-link>
            </li>
          </ul>
        </div>
      </li>
      <li
        v-for="school in education"
        :key="school.id"
        v-reveal
        class="timeline__item timeline__item--edu"
        :class="{ 'is-todo': school.todo }"
      >
        <p class="timeline__period mono">{{ formatPeriod(school.period) }}</p>
        <div class="timeline__content">
          <p class="eyebrow">{{ t.sections.education }}</p>
          <h3 class="timeline__title">
            {{ loc(school.degree) }} <span class="timeline__org">· {{ school.school }}</span>
          </h3>
          <p class="timeline__place muted">{{ loc(school.location) }}</p>
          <p v-if="school.summary" class="timeline__summary">{{ loc(school.summary) }}</p>
        </div>
      </li>
    </ol>
  </section>

  <!-- Featured projects -->
  <section class="section container" aria-labelledby="projects">
    <SectionHeader id="projects" index="03" :title="t.sections.featured" :lead="t.sections.featuredLead" />
    <div class="grid">
      <ProjectCard v-for="project in featuredProjects" :key="project.slug" v-reveal :project="project" />
    </div>
    <div class="more">
      <router-link to="/projects" class="btn btn--ghost">
        {{ t.sections.allProjects }}
        <AppIcon name="arrow-right" :size="16" />
      </router-link>
    </div>
  </section>

  <!-- Skills -->
  <section class="section container" aria-labelledby="skills">
    <SectionHeader id="skills" index="04" :title="t.sections.skills" :lead="t.sections.skillsLead" />
    <div class="skills">
      <div v-for="group in skillGroups" :key="group.id" v-reveal class="skills__group card">
        <h3 class="skills__label mono">{{ loc(group.label) }}</h3>
        <ul class="skills__list">
          <li v-for="skill in group.skills" :key="skill.name">
            <router-link
              v-if="projectsUsing(skill).length"
              :to="{ path: '/projects', query: { tech: skill.aliases?.[0] ?? skill.name } }"
              class="skill skill--linked"
              :title="`${t.projects.usedIn} ${projectsUsing(skill)
                .map((p) => loc(p.title))
                .join(', ')}`"
            >
              {{ skill.name }}
              <span class="skill__count mono">{{ projectsUsing(skill).length }}</span>
            </router-link>
            <span v-else class="skill">{{ skill.name }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- Contact -->
  <section class="section container" aria-labelledby="contact">
    <div v-reveal class="contact card">
      <SectionHeader id="contact" index="05" :title="t.sections.contact" :lead="t.sections.contactLead" />
      <div class="contact__actions">
        <a :href="`mailto:${profile.email}`" class="btn btn--primary">
          <AppIcon name="mail" :size="16" />
          {{ profile.email }}
        </a>
        <a
          v-if="profile.linkedinUrl"
          :href="profile.linkedinUrl"
          target="_blank"
          rel="noopener"
          class="btn btn--ghost"
        >
          <AppIcon name="linkedin" :size="16" />
          LinkedIn
          <span class="sr-only">{{ t.a11y.external }}</span>
        </a>
        <a :href="profile.githubUrl" target="_blank" rel="noopener" class="btn btn--ghost">
          <AppIcon name="github" :size="16" />
          GitHub
          <span class="sr-only">{{ t.a11y.external }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---------- Hero ---------- */
.hero {
  padding-top: clamp(4rem, 12vh, 8rem);
}

.hero__name {
  font-size: clamp(2.6rem, 7vw, 4.5rem);
  letter-spacing: -0.04em;
  margin-top: var(--space-3);
}

.hero__title {
  font-size: clamp(1.25rem, 3vw, 1.75rem);
  font-weight: 550;
  color: var(--accent);
  margin-top: var(--space-2);
}

.hero__tagline {
  max-width: 60ch;
  font-size: 1.1rem;
  color: var(--text-muted);
  margin-top: var(--space-6);
}

.hero__location {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-4);
  font-size: 0.85rem;
  color: var(--text-dim);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-8);
}

.hero__socials {
  display: flex;
  gap: var(--space-4);
  padding-inline: var(--space-3);
}

.hero__socials a {
  color: var(--text-muted);
}

.hero__socials a:hover {
  color: var(--accent);
}

/* ---------- About ---------- */
.about {
  display: grid;
  gap: var(--space-4);
  max-width: 72ch;
  font-size: 1.05rem;
}

/* ---------- Timeline ---------- */
.timeline {
  list-style: none;
  border-left: 1px solid var(--border-strong);
  margin-left: var(--space-2);
}

.timeline__item {
  position: relative;
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: var(--space-6);
  padding: 0 0 var(--space-12) var(--space-8);
}

.timeline__item:last-child {
  padding-bottom: 0;
}

.timeline__item::before {
  content: '';
  position: absolute;
  left: -6px;
  top: 6px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--bg);
  border: 2px solid var(--accent);
}

.timeline__item--edu::before {
  border-color: var(--text-dim);
}

.timeline__item.is-todo {
  opacity: 0.5;
  outline: 1px dashed var(--text-dim);
}

.timeline__period {
  font-size: 0.8rem;
  color: var(--text-dim);
  padding-top: 2px;
}

.timeline__title {
  font-size: 1.15rem;
}

.timeline__org {
  color: var(--accent);
  font-weight: 550;
}

.timeline__place {
  font-size: 0.875rem;
  margin-top: var(--space-1);
}

.timeline__summary {
  margin-top: var(--space-3);
  max-width: 65ch;
}

.timeline__projects {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.timeline__projects a {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.925rem;
}

/* ---------- Projects ---------- */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: var(--space-6);
}

.more {
  margin-top: var(--space-8);
  display: flex;
  justify-content: center;
}

/* ---------- Skills ---------- */
.skills {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: var(--space-4);
}

.skills__group {
  padding: var(--space-6);
}

.skills__label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: var(--space-4);
}

.skills__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.skill {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0.3rem 0.7rem;
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  color: var(--text-heading);
}

.skill--linked:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.skill__count {
  font-size: 0.7rem;
  color: var(--text-dim);
}

/* ---------- Contact ---------- */
.contact {
  padding: clamp(var(--space-8), 5vw, var(--space-16));
  background:
    radial-gradient(circle at 100% 0%, var(--accent-soft), transparent 50%),
    var(--bg-elevated);
}

.contact :deep(.section-header) {
  margin-bottom: var(--space-8);
}

.contact__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

@media (max-width: 700px) {
  .timeline__item {
    grid-template-columns: 1fr;
    gap: var(--space-2);
    padding-left: var(--space-6);
  }
}
</style>
