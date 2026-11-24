import { useContext, useMemo } from 'react'
import { RoadmapContext } from '../context/roadmap-context'
import type { RoadmapContextValue } from '../context/roadmap-context'
import type { Day, Sprint, Week } from '../db/types'

export function useRoadmap(): RoadmapContextValue {
  const context = useContext(RoadmapContext)
  if (!context) throw new Error('useRoadmap debe usarse dentro de <RoadmapProvider>')
  return context
}

export interface RoadmapSelectors {
  sprints: Sprint[]
  weeks: Week[]
  days: Day[]
  getSprint: (id: string) => Sprint | undefined
  getWeek: (idOrNumber: string | number) => Week | undefined
  getDay: (id: string) => Day | undefined
  getSprintOfWeek: (week: Week) => Sprint | undefined
  getWeekOfDay: (day: Day) => Week | undefined
}

/** Selectores derivados del roadmap cargado en el contexto. */
export function useRoadmapSelectors(): RoadmapSelectors {
  const { roadmap } = useRoadmap()

  return useMemo(() => {
    const sprints = roadmap?.sprints ?? []
    const weeks = sprints.flatMap((sprint) => sprint.weeks)
    const days = weeks.flatMap((week) => week.days)

    const getSprint = (id: string) => sprints.find((sprint) => sprint.id === id)
    const getWeek = (idOrNumber: string | number) =>
      typeof idOrNumber === 'number'
        ? weeks.find((week) => week.number === idOrNumber)
        : weeks.find((week) => week.id === idOrNumber)
    const getDay = (id: string) => days.find((day) => day.id === id)
    const getSprintOfWeek = (week: Week) =>
      sprints.find((sprint) => sprint.weeks.some((item) => item.id === week.id))
    const getWeekOfDay = (day: Day) =>
      weeks.find((week) => week.days.some((item) => item.id === day.id))

    return {
      sprints,
      weeks,
      days,
      getSprint,
      getWeek,
      getDay,
      getSprintOfWeek,
      getWeekOfDay,
    }
  }, [roadmap])
}
