<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import AppIcon from '@/components/AppIcon.vue'

defineProps<{ message?: string }>()
const { t } = useLocale()
</script>

<template>
  <div class="page container not-found">
    <p class="not-found__code mono">404</p>
    <h1 class="page__title">{{ t.notFound.title }}</h1>
    <p class="muted">{{ message ?? t.notFound.text }}</p>
    <router-link to="/" class="btn btn--primary">
      <AppIcon name="arrow-left" :size="16" />
      {{ t.notFound.home }}
    </router-link>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
  padding-top: clamp(4rem, 15vh, 10rem);
}

.not-found__code {
  font-size: 0.9rem;
  color: var(--accent);
}
</style>
