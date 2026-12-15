<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import { profile } from '@/data'
import AppIcon from './AppIcon.vue'

const { t } = useLocale()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <p class="muted">© {{ year }} {{ profile.name }} · {{ t.footer.built }}</p>
      <div class="footer__links">
        <a :href="profile.githubUrl" target="_blank" rel="noopener" :aria-label="`GitHub ${t.a11y.external}`">
          <AppIcon name="github" />
        </a>
        <a
          v-if="profile.linkedinUrl"
          :href="profile.linkedinUrl"
          target="_blank"
          rel="noopener"
          :aria-label="`LinkedIn ${t.a11y.external}`"
        >
          <AppIcon name="linkedin" />
        </a>
        <a :href="`mailto:${profile.email}`" :aria-label="t.contact.email">
          <AppIcon name="mail" />
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border);
  padding-block: var(--space-8);
  margin-top: var(--space-24);
  font-size: 0.875rem;
}

.footer__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  flex-wrap: wrap;
}

.footer__links {
  display: flex;
  gap: var(--space-4);
}

.footer__links a {
  color: var(--text-muted);
}

.footer__links a:hover {
  color: var(--accent);
}
</style>
