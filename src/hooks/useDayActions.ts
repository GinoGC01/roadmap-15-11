import { useCallback } from 'react'
import { useProgress } from './useProgress'
import { useConfirm } from './useConfirm'

export interface DayActionTarget {
  id: string
  /** Etiqueta legible: "Lun · Semana 5". */
  label?: string
}

export interface WeekActionTarget {
  id: string
  dayIds: string[]
  /** Etiqueta legible: "Semana 5". */
  label?: string
}

export interface SprintActionTarget {
  id: string
  /** Etiqueta legible: "Sprint 2 · Sistemas: Docker, servidor, redes". */
  label?: string
}

/**
 * Acciones sobre jornadas, semanas y sprints:
 * - marcar como hecho pide confirmación en un diálogo;
 * - desmarcar es inmediato (es reversible en un clic y conserva las notas).
 */
export function useDayActions() {
  const {
    isDayDone,
    setDayDone,
    setDaysDone,
    setWeekNotes,
    isSprintDone,
    setSprintDone,
    setSprintDemoNote,
  } = useProgress()
  const confirm = useConfirm()

  const markDayDone = useCallback(
    async (target: DayActionTarget) => {
      const ok = await confirm({
        title: '¿Marcar la jornada como hecha?',
        message: target.label
          ? `${target.label} queda como completada en tu avance. Si te equivocaste, podés desmarcarla cuando quieras.`
          : 'Queda como completada en tu avance. Si te equivocaste, podés desmarcarla cuando quieras.',
        confirmLabel: 'Sí, marcar como hecha',
        cancelLabel: 'Cancelar',
        variant: 'primary',
      })

      if (ok) setDayDone(target.id, true)
    },
    [confirm, setDayDone],
  )

  const markDayUndone = useCallback(
    (target: DayActionTarget) => {
      setDayDone(target.id, false)
    },
    [setDayDone],
  )

  const markWeekDone = useCallback(
    async (target: WeekActionTarget) => {
      const ok = await confirm({
        title: '¿Marcar la semana como completada?',
        message: target.label
          ? `${target.label} queda completa: se marcan sus ${target.dayIds.length} jornadas.`
          : `Se marcan sus ${target.dayIds.length} jornadas.`,
        confirmLabel: 'Sí, marcar la semana',
        cancelLabel: 'Cancelar',
        variant: 'primary',
      })

      if (ok) setDaysDone(target.dayIds, true)
    },
    [confirm, setDaysDone],
  )

  const markWeekUndone = useCallback(
    (target: WeekActionTarget) => {
      setDaysDone(target.dayIds, false)
    },
    [setDaysDone],
  )

  const markSprintDone = useCallback(
    async (target: SprintActionTarget) => {
      const ok = await confirm({
        title: '¿Marcar el sprint como hecho?',
        message: target.label
          ? `${target.label} queda como completado en tu avance. Asegurate de haber presentado la demo del último viernes.`
          : 'Queda como completado en tu avance.',
        confirmLabel: 'Sí, marcar como hecho',
        cancelLabel: 'Cancelar',
        variant: 'primary',
      })

      if (ok) setSprintDone(target.id, true)
    },
    [confirm, setSprintDone],
  )

  const markSprintUndone = useCallback(
    (target: SprintActionTarget) => {
      setSprintDone(target.id, false)
    },
    [setSprintDone],
  )

  return {
    isDayDone,
    markDayDone,
    markDayUndone,
    markWeekDone,
    markWeekUndone,
    setWeekNotes,
    isSprintDone,
    markSprintDone,
    markSprintUndone,
    setSprintDemoNote,
  }
}
