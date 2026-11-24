import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { useRoadmapSelectors } from './useRoadmap'
import type { Sprint, Week } from '../db/types'

export interface RoadmapContext {
  sprint: Sprint | null
  week: Week | null
}

/**
 * Contexto de la ruta actual: qué sprint y semana se está viendo.
 * Se usa para que el sidebar siga apuntando al sprint aunque navegues a
 * una semana concreta.
 */
export function useCurrentContext(): RoadmapContext {
  const { pathname } = useLocation()
  const { getSprint, getWeek, getSprintOfWeek } = useRoadmapSelectors()

  return useMemo(() => {
    const sprintMatch = /^\/sprint\/([^/]+)$/.exec(pathname)
    const weekMatch = /^\/semana\/([^/]+)$/.exec(pathname)

    if (sprintMatch) {
      return { sprint: getSprint(sprintMatch[1]) ?? null, week: null }
    }

    if (weekMatch) {
      const week = getWeek(Number(weekMatch[1])) ?? null
      return { sprint: week ? (getSprintOfWeek(week) ?? null) : null, week }
    }

    return { sprint: null, week: null }
  }, [pathname, getSprint, getWeek, getSprintOfWeek])
}
