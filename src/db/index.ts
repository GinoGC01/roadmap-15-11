import raw from './roadmap.json'
import type { Roadmap, Sprint, Week } from './types'

export * from './types'

/** Fuente de verdad de la app. Se genera con `npm run db:build`. */
export const roadmap = raw as Roadmap

export const sprints: Sprint[] = roadmap.sprints

export const weeks: Week[] = sprints.flatMap((sprint) => sprint.weeks)

export const totalWeeks = weeks.length

export function getSprintById(id: string): Sprint | undefined {
  return sprints.find((sprint) => sprint.id === id)
}

export function getSprintByNumber(number: number): Sprint | undefined {
  return sprints.find((sprint) => sprint.number === number)
}

export function getWeekById(id: string): Week | undefined {
  return weeks.find((week) => week.id === id)
}

export function getWeekByNumber(number: number): Week | undefined {
  return weeks.find((week) => week.number === number)
}

export function getSprintOfWeek(week: Week): Sprint | undefined {
  return sprints.find((sprint) => sprint.weeks.some((item) => item.id === week.id))
}

/** Semana anterior y siguiente en el orden del roadmap (semana → semana). */
export function getAdjacentWeeks(weekId: string): { previous: Week | null; next: Week | null } {
  const index = weeks.findIndex((week) => week.id === weekId)
  if (index === -1) return { previous: null, next: null }
  return {
    previous: index > 0 ? weeks[index - 1] : null,
    next: index < weeks.length - 1 ? weeks[index + 1] : null,
  }
}

export function getThread(threadId: string) {
  return roadmap.meta.threads.find((thread) => thread.id === threadId)
}
