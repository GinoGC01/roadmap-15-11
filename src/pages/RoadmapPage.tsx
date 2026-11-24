import { useMemo, useState } from 'react'
import { Card } from '../components/ui/Card'
import { WeekBlock } from '../components/roadmap/WeekBlock'
import { ProgressBar } from '../components/ui/ProgressBar'
import { Button } from '../components/ui/Button'
import { useProgressStats } from '../hooks/useProgress'
import { useRoadmapSelectors } from '../hooks/useRoadmap'

export function RoadmapPage() {
  const { sprints } = useRoadmapSelectors()
  const stats = useProgressStats()
  const [query, setQuery] = useState('')
  const [onlyPending, setOnlyPending] = useState(false)

  const term = query.trim().toLowerCase()

  const visible = useMemo(
    () =>
      sprints
        .map((sprint) => {
          const weeks = sprint.weeks
            .map((week) => {
              if (onlyPending && stats.completedWeeks === stats.totalWeeks) return null
              if (!term) return week
              return (
                sprint.title.toLowerCase().includes(term) ||
                week.project.text.toLowerCase().includes(term) ||
                week.deliverable.text.toLowerCase().includes(term) ||
                (week.fundamentals?.text.toLowerCase().includes(term) ?? false)
              )
                ? week
                : null
            })
            .filter(Boolean)
          return { sprint, weeks: weeks as typeof sprint.weeks }
        })
        .filter((entry) => entry.weeks.length > 0),
    [sprints, term, onlyPending, stats.completedWeeks, stats.totalWeeks],
  )

  return (
    <div className="page">
      <header className="page__head">
        <span className="eyebrow">Roadmap por proyectos</span>
        <h1 className="page__title">
          8 sprints · 32 semanas
        </h1>
        <p className="muted page__lead">
          Marcá cada semana a medida que la completes. El avance se guarda en este navegador.
        </p>
      </header>

      <Card className="filters" flat>
        <input
          className="input"
          type="search"
          value={query}
          placeholder="Filtrar por sprint, proyecto o entregable…"
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Filtrar el roadmap"
        />
        <Button
          variant={onlyPending ? 'primary' : 'default'}
          size="sm"
          onClick={() => setOnlyPending((value) => !value)}
        >
          {onlyPending ? 'Solo pendientes' : 'Mostrar todo'}
        </Button>
        <span className="faint">
          {stats.completedWeeks}/{stats.totalWeeks} semanas hechas
        </span>
        <ProgressBar value={stats.percent} thin />
      </Card>

      {visible.length === 0 ? (
        <Card inset className="center">
          <p className="muted">Ninguna semana coincide con el filtro.</p>
        </Card>
      ) : (
        <div className="stack roadmap">
          {visible.map(({ sprint, weeks }) => (
            <section key={sprint.id} className="roadmap__stage">
              <header className="roadmap__stage-head">
                <span className="roadmap__dot" style={{ background: sprint.color }} aria-hidden="true" />
                <div className="stack-sm">
                  <span className="eyebrow">
                    Sprint {sprint.number} · semanas {sprint.weekFrom}–{sprint.weekTo}
                  </span>
                  <h2 className="roadmap__stage-title">{sprint.title}</h2>
                </div>
              </header>

              <div className="stack">
                {weeks.map((week) => (
                  <WeekBlock key={week.id} week={week} sprint={sprint} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
