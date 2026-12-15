<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import { useLocale } from '@/composables/useLocale'
import { profile } from '@/data'
import AppIcon from './AppIcon.vue'

const route = useRoute()
const { isDark, toggle } = useTheme()
const { t, locale, toggleLocale } = useLocale()
const open = ref(false)

const links = computed(() => [
  { to: { path: '/', hash: '#about' }, label: t.value.nav.about, key: 'about' },
  { to: { path: '/', hash: '#experience' }, label: t.value.nav.experience, key: 'experience' },
  { to: { path: '/projects' }, label: t.value.nav.projects, key: 'projects' },
  { to: { path: '/', hash: '#skills' }, label: t.value.nav.skills, key: 'skills' },
  { to: { path: '/', hash: '#contact' }, label: t.value.nav.contact, key: 'contact' },
])

function isActive(key: string) {
  return key === 'projects' && (route.name === 'projects' || route.name === 'project')
}

watch(
  () => route.fullPath,
  () => (open.value = false),
)
</script>

<template>
  <header class="nav">
    <nav class="nav__inner container" :aria-label="t.a11y.mainNav">
      <router-link to="/" class="nav__brand">
        <span class="nav__logo mono" aria-hidden="true">AD</span>
        <span>{{ profile.name }}</span>
      </router-link>

      <button
        class="nav__icon-btn nav__burger"
        :aria-expanded="open"
        aria-controls="nav-menu"
        :aria-label="t.nav.menu"
        @click="open = !open"
      >
        <AppIcon :name="open ? 'close' : 'menu'" :size="20" />
      </button>

      <div id="nav-menu" class="nav__menu" :class="{ 'nav__menu--open': open }">
        <ul class="nav__links">
          <li v-for="link in links" :key="link.key">
            <router-link
              :to="link.to"
              class="nav__link"
              :class="{ 'nav__link--active': isActive(link.key) }"
              :aria-current="isActive(link.key) ? 'page' : undefined"
            >
              {{ link.label }}
            </router-link>
          </li>
        </ul>
        <div class="nav__actions">
          <router-link to="/cv" class="btn btn--ghost btn--sm">
            <AppIcon name="file" :size="15" />
            {{ t.nav.cv }}
          </router-link>
          <button class="nav__icon-btn nav__lang mono" :aria-label="t.a11y.switchLang" @click="toggleLocale">
            {{ locale === 'fr' ? 'EN' : 'FR' }}
          </button>
          <button
            class="nav__icon-btn"
            :aria-label="isDark ? t.a11y.toLight : t.a11y.toDark"
            :title="isDark ? t.a11y.toLight : t.a11y.toDark"
            @click="toggle"
          >
            <AppIcon :name="isDark ? 'sun' : 'moon'" />
          </button>
        </div>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.nav__inner {
  height: var(--nav-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
}

.nav__brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-weight: 650;
  color: var(--text-heading);
  white-space: nowrap;
}

.nav__brand:hover {
  color: var(--text-heading);
}

.nav__logo {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background: var(--accent-soft);
  color: var(--accent);
  border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
  font-size: 0.8rem;
  font-weight: 700;
}

.nav__menu {
  display: flex;
  align-items: center;
  gap: var(--space-6);
}

.nav__links {
  display: flex;
  gap: var(--space-1);
}

.nav__link {
  display: block;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  color: var(--text-muted);
  font-size: 0.925rem;
}

.nav__link:hover,
.nav__link--active {
  color: var(--text-heading);
  background: var(--bg-subtle);
}

.nav__actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.nav__icon-btn {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  color: var(--text-muted);
  transition:
    background-color 0.15s,
    color 0.15s;
}

.nav__icon-btn:hover {
  color: var(--text-heading);
  background: var(--bg-subtle);
}

.nav__lang {
  font-size: 0.8rem;
  font-weight: 600;
}

.nav__burger {
  display: none;
}

@media (max-width: 900px) {
  .nav__burger {
    display: grid;
  }

  .nav__menu {
    display: none;
    position: absolute;
    top: var(--nav-height);
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-4);
    padding: var(--space-4) var(--space-6) var(--space-6);
    background: var(--bg);
    border-bottom: 1px solid var(--border);
  }

  .nav__menu--open {
    display: flex;
  }

  .nav__links {
    flex-direction: column;
  }

  .nav__link {
    padding: var(--space-3);
  }
}
</style>
