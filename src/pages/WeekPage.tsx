import { Link, useParams } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Checkbox } from '../components/ui/Checkbox'
import { RichText } from '../components/ui/RichText'
import { ResourceLinks } from '../components/roadmap/ResourceLinks'
import { EmptyState } from '../components/ui/EmptyState'
import { paths } from '../routes/paths'
import { useDayActions } from '../hooks/useDayActions'
import { useRoadmap, useRoadmapSelectors } from '../hooks/useRoadmap'
import { useProgress } from '../hooks/useProgress'
import { formatMinutes } from '../utils/format'

const NOTE_FIELDS = [
  { key: 'understood', label: 'Qué entendí' },
  { key: 'blocked', label: 'Qué me trabó' },
  { key: 'next', label: 'Qué sigue' },
] as const

export function WeekPage() {
  const { weekNumber } = useParams()
  const { isDayDone, markDayDone, markDayUndone, markWeekDone, markWeekUndone, setWeekNotes } =
    useDayActions()
  const { getWeek, getSprintOfWeek, weeks } = useRoadmapSelectors()
  const { roadmap } = useRoadmap()
  const { state } = useProgress()
  const week = getWeek(Number(weekNumber))

  if (!week) {
    return (
      <div className="page">
        <EmptyState
          title="Semana no encontrada"
          description="El número de semana no existe en el roadmap."
          action={
            <Link className="btn" to={paths.roadmap}>
              Volver al roadmap
            </Link>
          }
        />
      </div>
    )
  }

  const sprint = getSprintOfWeek(week)
  const index = weeks.findIndex((item) => item.id === week.id)
  const previous = index > 0 ? weeks[index - 1] : null
  const next = index < weeks.length - 1 ? weeks[index + 1] : null
  const notes = state.weeks[week.id]?.notes ?? { understood: '', blocked: '', next: '' }
  const daysDone = week.days.filter((day) => isDayDone(day.id)).length
  const weekDone = daysDone === week.days.length
  const sprintResources = sprint
    ? (roadmap?.meta.sprintResources.find((item) => item.sprint === sprint.number) ?? null)
    : null

  return (
    <div className="page">
      <header className="page__head">
        <span className="eyebrow">
          {sprint ? `Sprint ${sprint.number} · ${sprint.title}` : 'Semana'} · Semana {week.number}
        </span>
        <span className="eyebrow">Qué construís esta semana</span>
        <h1 className="page__title">{week.project.text}</h1>
        <div className="row wrap">
          <Badge variant={weekDone ? 'solid' : 'muted'}>
            {daysDone}/{week.days.length} jornadas
          </Badge>
          <Button
            variant={weekDone ? 'default' : 'primary'}
            size="sm"
            onClick={() =>
              weekDone
                ? markWeekUndone({
                    id: week.id,
                    dayIds: week.days.map((day) => day.id),
                    label: `Semana ${week.number}`,
                  })
                : markWeekDone({
                    id: week.id,
                    dayIds: week.days.map((day) => day.id),
                    label: `Semana ${week.number}`,
                  })
            }
          >
            {weekDone ? 'Desmarcar semana' : 'Marcar semana completada'}
          </Button>
        </div>
      </header>

      {week.fundamentals ? (
        <Card inset className="week-fundamentals">
          <span className="eyebrow">Fundamentos de la semana</span>
          <p><RichText raw={week.fundamentals.raw} /></p>
        </Card>
      ) : null}

      <Card className="week-deliverable" accent>
        <div className="stack-sm">
          <span className="eyebrow">Entregable del viernes</span>
          <h2 className="section__title">{week.deliverable.text}</h2>
        </div>
        <p className="muted">
          Escribí el README.md antes del código y completalo al final con "qué aprendí y qué falló".
        </p>
      </Card>

      {sprintResources ? (
        <Card className="sprint-resources">
          <span className="eyebrow">Recursos del sprint</span>
          <div className="stack-sm">
            <span className="faint">Original (inglés)</span>
            <ResourceLinks links={sprintResources.original.links} />
          </div>
          <div className="stack-sm">
            <span className="faint">Opción en español</span>
            <ResourceLinks links={sprintResources.spanish.links} />
          </div>
        </Card>
      ) : null}

      <section className="stack">
        {week.days.map((day) => {
          const done = isDayDone(day.id)
          return (
            <Card
              key={day.id}
              id={day.id}
              className={`day-card${done ? ' day-card--done' : ''}`}
              style={sprint ? ({ '--accent': sprint.color } as CSSProperties) : undefined}
            >
              <div className="day-card__head">
                <Checkbox
                  checked={done}
                  onChange={() =>
                    done
                      ? markDayUndone({ id: day.id, label: `${day.weekday} · Semana ${week.number}` })
                      : markDayDone({ id: day.id, label: `${day.weekday} · Semana ${week.number}` })
                  }
                  label={`Marcar ${day.weekday}`}
                  title={done ? 'Desmarcar jornada' : 'Marcar jornada como hecha'}
                />
                <strong className="day-card__weekday">{day.weekday}</strong>
                <span className="faint day-card__time">
                  {formatMinutes(day.estimatedMinutes)}
                </span>
              </div>
              <div className="day-card__blocks">
                <div className="day-card__block">
                  <span className="eyebrow">Qué aprendés</span>
                  <p><RichText raw={day.learn.raw} /></p>
                </div>
                <div className="day-card__block">
                  <span className="eyebrow">Qué hacés</span>
                  <p><RichText raw={day.task.raw} /></p>
                </div>
                {day.deliverable ? (
                  <div className="day-card__block">
                    <span className="eyebrow">Entregable</span>
                    <p><RichText raw={day.deliverable.raw} /></p>
                  </div>
                ) : null}
                {day.resource ? (
                  <div className="day-card__block">
                    <span className="eyebrow">Recurso</span>
                    <ResourceLinks links={[day.resource]} />
                  </div>
                ) : null}
              </div>
            </Card>
          )
        })}
      </section>

      <Card className="week-notes" accent>
        <div className="stack-sm">
          <span className="eyebrow">Registro de la semana</span>
          <h2 className="section__title">Qué entendí, qué me trabó, qué sigue</h2>
        </div>

        <div className="notes-grid">
          {NOTE_FIELDS.map((field) => (
            <label key={field.key} className="stack-sm">
              <span className="eyebrow">{field.label}</span>
              <textarea
                className="textarea"
                rows={3}
                value={notes[field.key]}
                placeholder="Escribí acá…"
                onChange={(event) => setWeekNotes(week.id, field.key, event.target.value)}
              />
            </label>
          ))}
        </div>

        <p className="faint">El registro se guarda solo en este navegador (localStorage).</p>
      </Card>

      <nav className="pager">
        {previous ? (
          <Link className="btn" to={paths.week(previous.number)}>
            ← Semana {previous.number}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="btn" to={paths.week(next.number)}>
            Semana {next.number} →
          </Link>
        ) : (
          <span />
        )}
      </nav>

      {sprint ? (
        <div className="row wrap">
          <Badge variant="muted">Sprint {sprint.number}</Badge>
          <Link className="link-arrow" to={paths.sprint(sprint.id)}>
            Ver el sprint completo y sus recursos →
          </Link>
        </div>
      ) : null}
    </div>
  )
}
