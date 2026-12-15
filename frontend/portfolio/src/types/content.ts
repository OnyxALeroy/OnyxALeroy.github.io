export type Locale = 'fr' | 'en'

export type Localized<T = string> = Record<Locale, T>

/** Year-month string, e.g. "2026-03". `null` end means "present". */
export interface Period {
  start: string
  end: string | null
}

export interface Profile {
  name: string
  handle: string
  title: Localized
  tagline: Localized
  bio: Localized<string[]>
  location: Localized
  availability: Localized | null
  email: string
  phone: string | null
  githubUrl: string
  linkedinUrl: string | null
  siteUrl: string
}

export interface Experience {
  id: string
  company: string
  role: Localized
  location: Localized
  period: Period
  summary: Localized
  /** Project slugs (projects.json) delivered during this experience. */
  projects: string[]
  /** Set to true for entries the owner still has to fill in; hidden from the site. */
  todo?: boolean
}

export interface Education {
  id: string
  school: string
  degree: Localized
  location: Localized
  period: Period
  summary: Localized | null
  todo?: boolean
}

export type ProjectKind = 'pro' | 'perso' | 'school'

export interface Project {
  slug: string
  kind: ProjectKind
  featured: boolean
  period: Period
  title: Localized
  /** Generic client/domain description (anonymized for pro projects). */
  context: Localized | null
  summary: Localized
  role: Localized
  highlights: Localized<string[]>
  stack: string[]
  company: string | null
  confidential: boolean
  links: { github?: string; demo?: string }
  image: string | null
}

export interface MinorRepo {
  name: string
  url: string
  description: Localized
  stack: string[]
}

export interface SkillGroup {
  id: string
  label: Localized
  /** Display name of each skill. A skill matches a project if one of its `aliases` (or its name) is in the project's stack. */
  skills: { name: string; aliases?: string[] }[]
}
