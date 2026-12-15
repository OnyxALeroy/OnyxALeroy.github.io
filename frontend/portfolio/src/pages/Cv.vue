<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { education, experience, findProject, profile, projects, skillGroups } from '@/data'
import AppIcon from '@/components/AppIcon.vue'

const { t, loc, formatPeriod } = useLocale()

const personalProjects = computed(() => projects.filter((p) => p.kind === 'perso' && p.featured))

const experienceProjects = (slugs: string[]) =>
  slugs.map(findProject).filter((p) => p !== undefined)

const siteHost = profile.siteUrl.replace(/^https?:\/\//, '')
const githubHost = profile.githubUrl.replace(/^https?:\/\//, '')

function print() {
  window.print()
}
</script>

<template>
  <div class="cv-page container">
    <div class="cv-toolbar">
      <button class="btn btn--primary" @click="print">
        <AppIcon name="printer" :size="16" />
        {{ t.cv.print }}
      </button>
      <p class="cv-toolbar__hint muted">{{ t.cv.hint }}</p>
    </div>

    <article class="cv">
      <header class="cv__header">
        <div>
          <h1 class="cv__name">{{ profile.name }}</h1>
          <p class="cv__title">{{ loc(profile.title) }}</p>
        </div>
        <ul class="cv__contact">
          <li><AppIcon name="pin" :size="13" />{{ loc(profile.location) }}</li>
          <li>
            <AppIcon name="mail" :size="13" /><a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
          </li>
          <li v-if="profile.phone"><AppIcon name="phone" :size="13" />{{ profile.phone }}</li>
          <li>
            <AppIcon name="github" :size="13" /><a :href="profile.githubUrl">{{ githubHost }}</a>
          </li>
          <li>
            <AppIcon name="external" :size="13" /><a :href="profile.siteUrl">{{ siteHost }}</a>
          </li>
        </ul>
      </header>

      <p class="cv__intro">{{ loc(profile.bio)[0] }}</p>

      <div class="cv__body">
        <div class="cv__main">
          <section>
            <h2 class="cv__section">{{ t.cv.experience }}</h2>
            <div v-for="job in experience" :key="job.id" class="cv__entry">
              <div class="cv__entry-head">
                <h3>{{ loc(job.role) }} — {{ job.company }}</h3>
                <span class="cv__date">{{ formatPeriod(job.period) }}</span>
              </div>
              <p class="cv__muted">{{ loc(job.location) }} · {{ loc(job.summary) }}</p>
              <div v-for="project in experienceProjects(job.projects)" :key="project.slug" class="cv__mission">
                <h4>
                  {{ loc(project.title) }}
                  <span class="cv__date">{{ formatPeriod(project.period) }}</span>
                </h4>
                <ul>
                  <li v-for="(item, i) in loc(project.highlights).slice(0, 3)" :key="i">{{ item }}</li>
                </ul>
                <p class="cv__stack">{{ project.stack.join(' · ') }}</p>
              </div>
            </div>
          </section>

          <section>
            <h2 class="cv__section">{{ t.cv.projects }}</h2>
            <div v-for="project in personalProjects" :key="project.slug" class="cv__mission">
              <h4>
                {{ loc(project.title) }}
                <span class="cv__date">{{ formatPeriod(project.period) }}</span>
              </h4>
              <p>{{ loc(project.summary) }}</p>
              <p class="cv__stack">{{ project.stack.join(' · ') }}</p>
            </div>
          </section>
        </div>

        <aside class="cv__side">
          <section v-if="education.length">
            <h2 class="cv__section">{{ t.cv.education }}</h2>
            <div v-for="school in education" :key="school.id" class="cv__entry">
              <h3>{{ loc(school.degree) }}</h3>
              <p class="cv__muted">{{ school.school }} · {{ formatPeriod(school.period) }}</p>
            </div>
          </section>

          <section>
            <h2 class="cv__section">{{ t.cv.skills }}</h2>
            <div v-for="group in skillGroups" :key="group.id" class="cv__skills">
              <h3>{{ loc(group.label) }}</h3>
              <p>{{ group.skills.map((s) => s.name).join(', ') }}</p>
            </div>
          </section>
        </aside>
      </div>
    </article>
  </div>
</template>

<style scoped>
.cv-page {
  padding-block: var(--space-8) var(--space-16);
}

.cv-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.cv-toolbar__hint {
  font-size: 0.85rem;
}

/* The sheet always uses a light, print-like palette regardless of the site theme. */
.cv {
  --cv-text: #1f2430;
  --cv-muted: #5b6372;
  --cv-accent: #5b21b6;
  --cv-line: #e1e3e8;

  max-width: 210mm;
  margin-inline: auto;
  padding: 14mm 14mm;
  background: #fff;
  color: var(--cv-text);
  font-size: 10pt;
  line-height: 1.45;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.cv a {
  color: inherit;
}

.cv h1,
.cv h2,
.cv h3,
.cv h4 {
  color: var(--cv-text);
  letter-spacing: -0.01em;
}

.cv__header {
  display: flex;
  justify-content: space-between;
  gap: 8mm;
  padding-bottom: 5mm;
  border-bottom: 2px solid var(--cv-accent);
}

.cv__name {
  font-size: 22pt;
}

.cv__title {
  font-size: 12pt;
  color: var(--cv-accent);
  font-weight: 600;
}

.cv__contact {
  display: grid;
  gap: 1mm;
  font-size: 8.5pt;
  color: var(--cv-muted);
}

.cv__contact li {
  display: flex;
  align-items: center;
  gap: 2mm;
}

.cv__intro {
  margin-block: 5mm;
  color: var(--cv-muted);
}

.cv__body {
  display: grid;
  grid-template-columns: 1fr 55mm;
  gap: 8mm;
}

.cv__section {
  font-size: 9pt;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--cv-accent) !important;
  border-bottom: 1px solid var(--cv-line);
  padding-bottom: 1mm;
  margin: 2mm 0 3mm;
}

.cv__main section + section,
.cv__side section + section {
  margin-top: 5mm;
}

.cv__entry + .cv__entry {
  margin-top: 3mm;
}

.cv__entry-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 4mm;
}

.cv__entry h3 {
  font-size: 10.5pt;
}

.cv__muted {
  color: var(--cv-muted);
  font-size: 9pt;
}

.cv__date {
  font-family: var(--font-mono);
  font-size: 8pt;
  font-weight: 400;
  color: var(--cv-muted);
  white-space: nowrap;
}

.cv__mission {
  margin-top: 3mm;
  break-inside: avoid;
}

.cv__mission h4 {
  display: flex;
  justify-content: space-between;
  gap: 4mm;
  font-size: 9.5pt;
}

.cv__mission ul {
  list-style: disc;
  padding-left: 4.5mm;
  margin-top: 1mm;
}

.cv__stack {
  margin-top: 1mm;
  font-family: var(--font-mono);
  font-size: 7.5pt;
  color: var(--cv-accent);
}

.cv__skills + .cv__skills {
  margin-top: 2.5mm;
}

.cv__skills h3 {
  font-size: 9pt;
}

.cv__skills p {
  font-size: 8.5pt;
  color: var(--cv-muted);
}

@media (max-width: 760px) {
  .cv {
    padding: var(--space-6);
  }

  .cv__header,
  .cv__body {
    display: block;
  }

  .cv__contact,
  .cv__side {
    margin-top: var(--space-6);
  }
}
</style>

<style>
@media print {
  @page {
    size: A4;
    margin: 0;
  }

  html,
  body {
    background: #fff !important;
  }

  .skip-link,
  .nav,
  .footer,
  .cv-toolbar {
    display: none !important;
  }

  #main {
    min-height: 0;
  }

  .cv-page {
    padding: 0 !important;
    max-width: none !important;
  }

  .cv {
    box-shadow: none !important;
    border-radius: 0 !important;
    max-width: none !important;
  }
}
</style>
