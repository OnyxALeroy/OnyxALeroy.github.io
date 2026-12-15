import type {
  Education,
  Experience,
  MinorRepo,
  Profile,
  Project,
  SkillGroup,
} from '@/types/content'
import profileJson from './profile.json'
import experienceJson from './experience.json'
import educationJson from './education.json'
import projectsJson from './projects.json'
import reposJson from './repos.json'
import skillsJson from './skills.json'

/** Entries flagged `todo` are shown in dev (to fill them in) but never in production. */
const showTodo = import.meta.env.DEV
const visible = <T extends { todo?: boolean }>(items: T[]) =>
  items.filter((item) => showTodo || !item.todo)

/** Most recent first; ongoing (end = null) counts as now. */
const byRecency = <T extends { period: { start: string; end: string | null } }>(a: T, b: T) =>
  (b.period.end ?? '9999').localeCompare(a.period.end ?? '9999') ||
  b.period.start.localeCompare(a.period.start)

export const profile = profileJson as Profile
export const experience = visible(experienceJson as Experience[]).sort(byRecency)
export const education = visible(educationJson as Education[]).sort(byRecency)
export const projects = (projectsJson as Project[]).slice().sort(byRecency)
export const minorRepos = reposJson as MinorRepo[]
export const skillGroups = skillsJson as SkillGroup[]

export const featuredProjects = projects.filter((p) => p.featured)

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

/** All technologies used across projects, by number of projects (desc). */
export const allTechnologies: string[] = (() => {
  const counts = new Map<string, number>()
  for (const p of projects) for (const tech of p.stack) counts.set(tech, (counts.get(tech) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t)
})()

export function projectsUsing(skill: { name: string; aliases?: string[] }): Project[] {
  const names = new Set([skill.name, ...(skill.aliases ?? [])])
  return projects.filter((p) => p.stack.some((tech) => names.has(tech)))
}
