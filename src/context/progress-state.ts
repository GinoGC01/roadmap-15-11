/**
 * Modelo de progreso del usuario (días, notas de semana y sprints).
 *
 * Es lógica pura: no depende de React ni del DOM, para poder validarla aislada.
 */

export interface WeekNotes {
  understood: string
  blocked: string
  next: string
}

export interface DayProgress {
  done: boolean
  completedAt: string | null
}

export interface WeekProgress {
  notes: WeekNotes
}

export interface SprintProgress {
  done: boolean
  completedAt: string | null
  /** Nota de la demo del sprint (evidencia de la presentación). */
  demoNote: string
}

export interface ProgressState {
  version: number
  days: Record<string, DayProgress>
  weeks: Record<string, WeekProgress>
  sprints: Record<string, SprintProgress>
  updatedAt: string
}

export const PROGRESS_STORAGE_KEY = 'roadmap-ai:progress:v3'

export const emptyNotes: WeekNotes = { understood: '', blocked: '', next: '' }

export function createEmptyState(): ProgressState {
  return { version: 3, days: {}, weeks: {}, sprints: {}, updatedAt: new Date().toISOString() }
}

/** Construye el progreso de un día completando los campos faltantes. */
export function createDayProgress(partial: Partial<DayProgress> = {}): DayProgress {
  return {
    done: partial.done ?? false,
    completedAt: partial.completedAt ?? null,
  }
}

/** Construye el progreso de una semana (solo notas) completando los campos faltantes. */
export function createWeekProgress(partial: Partial<WeekProgress> = {}): WeekProgress {
  return {
    notes: { ...emptyNotes, ...(partial.notes ?? {}) },
  }
}

/** Construye el progreso de un sprint completando los campos faltantes. */
export function createSprintProgress(partial: Partial<SprintProgress> = {}): SprintProgress {
  return {
    done: partial.done ?? false,
    completedAt: partial.completedAt ?? null,
    demoNote: partial.demoNote ?? '',
  }
}

/**
 * Migra el estado guardado (o importado) a la versión actual.
 *
 * Regla de invariante: un sprint hecho siempre tiene todas sus semanas hechas.
 * Las semanas marcadas antes de la migración se consideran entregadas.
 */
export function normalizeState(raw: ProgressState): ProgressState {
  const fallback = createEmptyState()
  if (!raw || typeof raw !== 'object') return fallback

  const days: Record<string, DayProgress> = {}
  for (const [dayId, entry] of Object.entries(raw.days ?? {})) {
    days[dayId] = createDayProgress(entry ?? {})
  }

  const weeks: Record<string, WeekProgress> = {}
  for (const [weekId, entry] of Object.entries(raw.weeks ?? {})) {
    weeks[weekId] = createWeekProgress(entry ?? {})
  }

  const sprints: Record<string, SprintProgress> = {}
  for (const [sprintId, entry] of Object.entries(raw.sprints ?? {})) {
    sprints[sprintId] = createSprintProgress(entry ?? {})
  }

  return {
    version: fallback.version,
    days,
    weeks,
    sprints,
    updatedAt: raw.updatedAt ?? fallback.updatedAt,
  }
}
