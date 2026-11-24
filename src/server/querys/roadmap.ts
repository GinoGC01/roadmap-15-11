import {
  getAdjacentWeeks,
  getSprintById,
  getSprintOfWeek,
  getWeekByNumber,
  roadmap,
  sprints,
  weeks,
} from '../../db'
import type { Roadmap, Sprint, Week } from '../../db'

/**
 * Capa de acceso a datos.
 *
 * Hoy responde desde el JSON local, pero todas las funciones son `async` y
 * devuelven Promesas: para migrar a un servidor real alcanza con reemplazar
 * el cuerpo de cada query por un `fetch` (mismo contrato, misma firma).
 */

const SIMULATED_LATENCY_MS = 120

function delay(ms = SIMULATED_LATENCY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export interface SearchResult {
  id: string
  kind: 'sprint' | 'semana' | 'recurso'
  title: string
  subtitle: string
  href: string
  sprintId: string
  color: string
}

export async function fetchRoadmap(): Promise<Roadmap> {
  await delay(0)
  return roadmap
}

export async function fetchSprints(): Promise<Sprint[]> {
  await delay()
  return sprints
}

export async function fetchSprint(sprintId: string): Promise<Sprint | null> {
  await delay()
  return getSprintById(sprintId) ?? null
}

export async function fetchWeek(weekNumber: number): Promise<Week | null> {
  await delay()
  return getWeekByNumber(weekNumber) ?? null
}

export async function fetchAdjacentWeeks(weekId: string): Promise<{ previous: Week | null; next: Week | null }> {
  await delay(0)
  return getAdjacentWeeks(weekId)
}

function matches(haystack: string, needle: string): boolean {
  return haystack.toLowerCase().includes(needle)
}

/** Busca en sprints, semanas y recursos (links). */
export async function fetchSearchResults(query: string, limit = 12): Promise<SearchResult[]> {
  await delay(0)
  const term = query.trim().toLowerCase()
  if (term.length < 2) return []

  const results: SearchResult[] = []

  for (const sprint of sprints) {
    if (matches(sprint.title, term)) {
      results.push({
        id: sprint.id,
        kind: 'sprint',
        title: sprint.title,
        subtitle: `Sprint ${sprint.number} · semanas ${sprint.weekFrom}–${sprint.weekTo}`,
        href: `/sprint/${sprint.id}`,
        sprintId: sprint.id,
        color: sprint.color,
      })
    }
  }

  for (const week of weeks) {
    const sprint = getSprintOfWeek(week)
    if (!sprint) continue
    if (matches(week.project.text, term) || matches(week.deliverable.text, term)) {
      results.push({
        id: week.id,
        kind: 'semana',
        title: `Semana ${week.number}: ${week.project.text}`,
        subtitle: week.deliverable.text,
        href: `/semana/${week.number}`,
        sprintId: sprint.id,
        color: sprint.color,
      })
    }
  }

  const seen = new Set<string>()
  const resources: SearchResult[] = []
  for (const week of weeks) {
    const sprint = getSprintOfWeek(week)
    if (!sprint) continue
    for (const link of [...week.project.links, ...(week.fundamentals?.links ?? [])]) {
      if (!matches(link.label, term) && !matches(link.url, term)) continue
      const key = `${link.url}-${week.id}`
      if (seen.has(key)) continue
      seen.add(key)
      resources.push({
        id: key,
        kind: 'recurso',
        title: link.label,
        subtitle: `${sprint.title} · Semana ${week.number}`,
        href: link.url,
        sprintId: sprint.id,
        color: sprint.color,
      })
    }
  }

  return [...results, ...resources].slice(0, limit)
}
