import { createContext } from 'react'
import type { ProgressState, WeekNotes } from './progress-state'

export type {
  WeekNotes,
  DayProgress,
  WeekProgress,
  SprintProgress,
  ProgressState,
} from './progress-state'
export {
  PROGRESS_STORAGE_KEY,
  createDayProgress,
  createWeekProgress,
  createSprintProgress,
  createEmptyState,
  emptyNotes,
  normalizeState,
} from './progress-state'

export interface ProgressContextValue {
  state: ProgressState
  isDayDone: (dayId: string) => boolean
  setDayDone: (dayId: string, done: boolean) => void
  setDaysDone: (dayIds: string[], done: boolean) => void
  setWeekNotes: (weekId: string, key: keyof WeekNotes, value: string) => void
  isSprintDone: (sprintId: string) => boolean
  setSprintDone: (sprintId: string, done: boolean) => void
  setSprintDemoNote: (sprintId: string, value: string) => void
  resetDay: (dayId: string) => void
  resetSprint: (sprintId: string) => void
  resetAll: () => void
  exportProgress: () => string
  importProgress: (raw: string) => boolean
}

export const ProgressContext = createContext<ProgressContextValue | null>(null)
