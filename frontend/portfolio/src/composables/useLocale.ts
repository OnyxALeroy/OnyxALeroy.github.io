import { computed, ref, watch } from 'vue'
import { messages } from '@/i18n/ui'
import type { Locale, Localized, Period } from '@/types/content'

const STORAGE_KEY = 'locale'

function detect(): Locale {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'fr' || stored === 'en') return stored
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

const locale = ref<Locale>(detect())

watch(
  locale,
  (value) => {
    document.documentElement.lang = value
    localStorage.setItem(STORAGE_KEY, value)
  },
  { immediate: true },
)

const t = computed(() => messages[locale.value])

function loc<T>(value: Localized<T>): T {
  return value[locale.value]
}

function formatMonth(ym: string): string {
  const [year, month] = ym.split('-').map(Number)
  if (!year) return ym
  if (!month) return String(year)
  return new Intl.DateTimeFormat(locale.value === 'fr' ? 'fr-FR' : 'en-GB', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, 1))
}

function formatPeriod(period: Period): string {
  const start = formatMonth(period.start)
  const end = period.end ? formatMonth(period.end) : t.value.period.present
  return start === end ? start : `${start} – ${end}`
}

function toggleLocale() {
  locale.value = locale.value === 'fr' ? 'en' : 'fr'
}

export function useLocale() {
  return { locale, t, loc, formatPeriod, toggleLocale }
}
