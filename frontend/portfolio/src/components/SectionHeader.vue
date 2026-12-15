<script setup lang="ts">
defineProps<{ index?: string; title: string; lead?: string; id?: string }>()
</script>

<template>
  <header class="section-header">
    <p v-if="index" class="eyebrow">{{ index }}</p>
    <h2 :id="id" class="section-header__title">{{ title }}</h2>
    <p v-if="lead" class="section-header__lead">{{ lead }}</p>
  </header>
</template>

<style scoped>
.section-header {
  margin-bottom: var(--space-12);
}

.section-header__title {
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  margin-top: var(--space-2);
}

.section-header__lead {
  margin-top: var(--space-3);
  color: var(--text-muted);
  max-width: 60ch;
}
</style>
