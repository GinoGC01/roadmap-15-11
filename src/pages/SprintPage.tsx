import { Link, useParams } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { WeekCard } from '../components/roadmap/WeekCard'
import { RichText } from '../components/ui/RichText'
import { ResourceLinks } from '../components/roadmap/ResourceLinks'
import { EmptyState } from '../components/ui/EmptyState'
import { paths } from '../routes/paths'
import { useRoadmap, useRoadmapSelectors } from '../hooks/useRoadmap'
import { useCanCompleteSprint } from '../hooks/useProgress'
import { useDayActions } from '../hooks/useDayActions'

export function SprintPage() {
  const { sprintId } = useParams()
  const { getSprint } = useRoadmapSelectors()
  const { roadmap } = useRoadmap()
  const { markSprintDone, markSprintUndone, isSprintDone } = useDayActions()
  const sprint = sprintId ? getSprint(sprintId) : undefined
  const canComplete = useCanCompleteSprint(sprint ?? null)
  const sprintDone = sprint ? isSprintDone(sprint.id) : false

  if (!sprint) {
    return (
      <div className="page">
        <EmptyState
          title="Sprint no encontrado"
          description="Ese sprint no existe en el roadmap."
          action={
            <Link className="btn" to={paths.roadmap}>
              Volver al roadmap
            </Link>
          }
        />
      </div>
    )
  }

  const resources = roadmap?.meta.sprintResources.find((item) => item.sprint === sprint.number) ?? null

  return (
    <div className="page">
      <header className="page__head">
        <span className="eyebrow">
          Sprint {sprint.number} · semanas {sprint.weekFrom}–{sprint.weekTo}
        </span>
        <h1 className="page__title">{sprint.title}</h1>
      </header>

      {sprint.note ? (
        <Card inset className="stage-note">
          <RichText raw={sprint.note.raw} />
        </Card>
      ) : null}

      {resources ? (
        <Card className="sprint-resources">
          <span className="eyebrow">Recursos del sprint</span>
          <div className="stack">
            <div className="stack-sm">
              <span className="faint">Original (inglés)</span>
              <ResourceLinks links={resources.original.links} />
              <p className="muted">
                <RichText raw={resources.original.raw} />
              </p>
            </div>
            <div className="stack-sm">
              <span className="faint">Opción en español</span>
              <ResourceLinks links={resources.spanish.links} />
              <p className="muted">
                <RichText raw={resources.spanish.raw} />
              </p>
            </div>
          </div>
        </Card>
      ) : null}

      <section className="stack">
        {sprint.weeks.map((week) => (
          <WeekCard key={week.id} week={week} sprintTitle={sprint.title} />
        ))}
      </section>

      {sprint.evaluation ? (
        <Card className="stage-evaluation" accent>
          <span className="eyebrow">{sprint.evaluation.title}</span>
          <p>
            <RichText raw={sprint.evaluation.raw} />
          </p>
        </Card>
      ) : null}

      <Card className="sprint-close" accent>
        <div className="row-between wrap">
          <div className="stack-sm">
            <span className="eyebrow">Cierre del sprint</span>
            <h2 className="section__title">Demo del último viernes</h2>
          </div>
          <Button
            variant={sprintDone ? 'default' : 'primary'}
            onClick={() =>
              sprintDone
                ? markSprintUndone({ id: sprint.id, label: `Sprint ${sprint.number}` })
                : markSprintDone({ id: sprint.id, label: `Sprint ${sprint.number} · ${sprint.title}` })
            }
          >
            {sprintDone ? 'Desmarcar sprint' : 'Marcar sprint como hecho'}
          </Button>
        </div>
        {!canComplete && !sprintDone ? (
          <p className="faint">
            Para marcar el sprint como hecho, completá primero todas las jornadas de sus semanas.
          </p>
        ) : null}
      </Card>
    </div>
  )
}
