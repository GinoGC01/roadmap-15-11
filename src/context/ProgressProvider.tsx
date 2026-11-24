import { useCallback, useMemo } from 'react'
import type { ReactNode } from 'react'
import { ProgressContext } from './progress-context'
import type { ProgressContextValue } from './progress-context'
import {
  createDayProgress,
  createWeekProgress,
  createSprintProgress,
  createEmptyState,
  normalizeState,
  PROGRESS_STORAGE_KEY,
} from './progress-state'
import type { ProgressState, WeekNotes } from './progress-state'
import { usePersistentState } from '../hooks/useLocalStorage'

interface ProgressProviderProps {
  children: ReactNode
}

export function ProgressProvider({ children }: ProgressProviderProps) {
  const [state, setState] = usePersistentState<ProgressState>(
    PROGRESS_STORAGE_KEY,
    createEmptyState(),
    (raw) => normalizeState(JSON.parse(raw) as ProgressState),
  )

  const commit = useCallback(
    (updater: (current: ProgressState) => ProgressState) => {
      setState((current) => ({ ...updater(current), updatedAt: new Date().toISOString() }))
    },
    [setState],
  )

  const isDayDone = useCallback((dayId: string) => state.days[dayId]?.done === true, [state.days])

  const setDayDone = useCallback(
    (dayId: string, done: boolean) => {
      commit((current) => {
        const entry = current.days[dayId]
        if ((entry?.done ?? false) === done) return current
        return {
          ...current,
          days: {
            ...current.days,
            [dayId]: createDayProgress({
              ...entry,
              done,
              completedAt: done ? new Date().toISOString() : null,
            }),
          },
        }
      })
    },
    [commit],
  )

  const setWeekNotes = useCallback(
    (weekId: string, key: keyof WeekNotes, value: string) => {
      commit((current) => {
        const entry = current.weeks[weekId]
        return {
          ...current,
          weeks: {
            ...current.weeks,
            [weekId]: createWeekProgress({
              ...entry,
              notes: { ...(entry?.notes ?? {}), [key]: value },
            }),
          },
        }
      })
    },
    [commit],
  )

  const setDaysDone = useCallback(
    (dayIds: string[], done: boolean) => {
      commit((current) => {
        const days = { ...current.days }
        for (const dayId of dayIds) {
          days[dayId] = createDayProgress({
            ...days[dayId],
            done,
            completedAt: done ? new Date().toISOString() : null,
          })
        }
        return { ...current, days }
      })
    },
    [commit],
  )

  const isSprintDone = useCallback((sprintId: string) => state.sprints[sprintId]?.done === true, [
    state.sprints,
  ])

  const setSprintDone = useCallback(
    (sprintId: string, done: boolean) => {
      commit((current) => {
        const entry = current.sprints[sprintId]
        if ((entry?.done ?? false) === done) return current
        return {
          ...current,
          sprints: {
            ...current.sprints,
            [sprintId]: createSprintProgress({
              ...entry,
              done,
              completedAt: done ? new Date().toISOString() : null,
            }),
          },
        }
      })
    },
    [commit],
  )

  const setSprintDemoNote = useCallback(
    (sprintId: string, value: string) => {
      commit((current) => {
        const entry = current.sprints[sprintId]
        return {
          ...current,
          sprints: {
            ...current.sprints,
            [sprintId]: createSprintProgress({ ...entry, demoNote: value }),
          },
        }
      })
    },
    [commit],
  )

  const resetDay = useCallback((dayId: string) => {
    commit((current) => {
      const days = { ...current.days }
      delete days[dayId]
      return { ...current, days }
    })
  }, [commit])

  const resetSprint = useCallback((sprintId: string) => {
    commit((current) => {
      const sprints = { ...current.sprints }
      delete sprints[sprintId]
      return { ...current, sprints }
    })
  }, [commit])

  const resetAll = useCallback(() => {
    setState(createEmptyState())
  }, [setState])

  const exportProgress = useCallback(
    () => JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2),
    [state],
  )

  const importProgress = useCallback(
    (raw: string) => {
      try {
        const parsed = JSON.parse(raw) as ProgressState
        if (!parsed || typeof parsed !== 'object' || !parsed.days) return false
        setState(normalizeState(parsed))
        return true
      } catch {
        return false
      }
    },
    [setState],
  )

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      isDayDone,
      setDayDone,
      setDaysDone,
      setWeekNotes,
      isSprintDone,
      setSprintDone,
      setSprintDemoNote,
      resetDay,
      resetSprint,
      resetAll,
      exportProgress,
      importProgress,
    }),
    [
      state,
      isDayDone,
      setDayDone,
      setDaysDone,
      setWeekNotes,
      isSprintDone,
      setSprintDone,
      setSprintDemoNote,
      resetDay,
      resetSprint,
      resetAll,
      exportProgress,
      importProgress,
    ],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}
