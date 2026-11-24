import { useContext, useMemo } from 'react'
import { ProgressContext } from '../context/progress-context'
import type { ProgressContextValue } from '../context/progress-context'
import type { Day, Sprint, Week } from '../db/types'
import { useRoadmapSelectors } from './useRoadmap'

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress debe usarse dentro de <ProgressProvider>')
  return context
}

export interface ProgressStats {
  completedDays: number
  totalDays: number
  completedWeeks: number
  totalWeeks: number
  completedSprints: number
  totalSprints: number
  percent: number
  hoursDone: number
  hoursTotal: number
  nextPendingDay: Day | null
  nextPendingWeek: Week | null
  nextPendingSprint: Sprint | null
}

export function useProgressStats(): ProgressStats {
  const { state } = useProgress()
  const { weeks, days, sprints, getWeekOfDay } = useRoadmapSelectors()

  return useMemo(() => {
    const completedDays = days.filter((day) => state.days[day.id]?.done).length
    const totalDays = days.length

    const weekDone = (week: Week) => week.days.every((day) => state.days[day.id]?.done)
    const completedWeeks = weeks.filter(weekDone).length
    const completedSprints = sprints.filter((sprint) => state.sprints[sprint.id]?.done).length

    const nextPendingDay = days.find((day) => !state.days[day.id]?.done) ?? null
    const nextPendingWeek = nextPendingDay ? (getWeekOfDay(nextPendingDay) ?? null) : null
    const nextPendingSprint = nextPendingWeek
      ? (sprints.find((sprint) => sprint.weeks.some((week) => week.id === nextPendingWeek.id)) ?? null)
      : null

    const hoursPerDay = 1.5

    return {
      completedDays,
      totalDays,
      completedWeeks,
      totalWeeks: weeks.length,
      completedSprints,
      totalSprints: sprints.length,
      percent: totalDays === 0 ? 0 : Math.round((completedDays / totalDays) * 100),
      hoursDone: Math.round(completedDays * hoursPerDay),
      hoursTotal: Math.round(totalDays * hoursPerDay),
      nextPendingDay,
      nextPendingWeek,
      nextPendingSprint,
    }
  }, [state.days, state.sprints, days, weeks, sprints, getWeekOfDay])
}

export interface ScopeProgress {
  done: number
  total: number
  percent: number
}

export function useWeekProgress(weekId: string): ScopeProgress {
  const { state } = useProgress()
  const { getWeek } = useRoadmapSelectors()

  return useMemo(() => {
    const week = getWeek(weekId)
    if (!week) return { done: 0, total: 0, percent: 0 }
    const done = week.days.filter((day) => state.days[day.id]?.done).length
    return {
      done,
      total: week.days.length,
      percent: week.days.length === 0 ? 0 : Math.round((done / week.days.length) * 100),
    }
  }, [state.days, getWeek, weekId])
}

export function useSprintProgress(sprintId: string): ScopeProgress {
  const { state } = useProgress()
  const { getSprint } = useRoadmapSelectors()

  return useMemo(() => {
    const sprint = getSprint(sprintId)
    if (!sprint) return { done: 0, total: 0, percent: 0 }
    const sprintDays = sprint.weeks.flatMap((week) => week.days)
    const done = sprintDays.filter((day) => state.days[day.id]?.done).length
    return {
      done,
      total: sprintDays.length,
      percent: sprintDays.length === 0 ? 0 : Math.round((done / sprintDays.length) * 100),
    }
  }, [state.days, getSprint, sprintId])
}

export function useDayDone(day: Day | null) {
  const { state } = useProgress()
  if (!day) return null
  return state.days[day.id] ?? null
}

export function useWeekDone(week: Week | null) {
  const { state } = useProgress()
  if (!week) return false
  return week.days.length > 0 && week.days.every((day) => state.days[day.id]?.done)
}

export function useSprintDone(sprint: Sprint | null) {
  const { state } = useProgress()
  if (!sprint) return false
  return state.sprints[sprint.id]?.done === true
}

export function useCanCompleteSprint(sprint: Sprint | null): boolean {
  const { state } = useProgress()
  if (!sprint) return false
  return sprint.weeks.every((week) => week.days.every((day) => state.days[day.id]?.done))
}
