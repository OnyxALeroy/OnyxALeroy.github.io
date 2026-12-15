<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { useLocale } from '@/composables/useLocale'

const { t } = useLocale()
</script>

<template>
  <a href="#main" class="skip-link">{{ t.a11y.skip }}</a>
  <NavBar />
  <main id="main" tabindex="-1">
    <router-view />
  </main>
  <SiteFooter />
</template>

<style>
#main {
  min-height: calc(100vh - var(--nav-height));
  outline: none;
}
</style>
