import { watch } from 'vue'
import type { RouteLocationNormalized } from 'vue-router'
import { findProject, profile } from '@/data'
import { useLocale } from './useLocale'

const { locale, t, loc } = useLocale()
let current: RouteLocationNormalized | null = null

function setMeta(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value)
}

function apply() {
  if (!current) return
  const route = current
  let title = `${profile.name} — ${t.value.seo.home}`
  let description = loc(profile.tagline)

  if (route.name === 'projects') {
    title = `${t.value.seo.projects} — ${profile.name}`
  } else if (route.name === 'project') {
    const project = findProject(String(route.params.slug))
    if (project) {
      title = `${loc(project.title)} — ${profile.name}`
      description = loc(project.summary)
    } else {
      title = `${t.value.seo.notFound} — ${profile.name}`
    }
  } else if (route.name === 'cv') {
    title = `${t.value.seo.cv} — ${profile.name}`
  } else if (route.name === 'not-found') {
    title = `${t.value.seo.notFound} — ${profile.name}`
  }

  const url = profile.siteUrl + route.path
  document.title = title
  setMeta('meta[name="description"]', 'content', description)
  setMeta('meta[property="og:title"]', 'content', title)
  setMeta('meta[property="og:description"]', 'content', description)
  setMeta('meta[property="og:url"]', 'content', url)
  setMeta('meta[property="og:locale"]', 'content', locale.value === 'fr' ? 'fr_FR' : 'en_US')
  setMeta('link[rel="canonical"]', 'href', url)
}

watch(locale, apply)

export function useSeo() {
  return {
    update(route: RouteLocationNormalized) {
      current = route
      apply()
    },
  }
}
