import { Link } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { Card } from '../ui/Card'
import { ProgressBar } from '../ui/ProgressBar'
import type { Sprint } from '../../db/types'
import { useSprintProgress } from '../../hooks/useProgress'

interface SprintProgressListProps {
  sprints: Sprint[]
}

export function SprintProgressList({ sprints }: SprintProgressListProps) {
  return (
    <div className="stack">
      {sprints.map((sprint) => (
        <SprintProgressRow key={sprint.id} sprint={sprint} />
      ))}
    </div>
  )
}

function SprintProgressRow({ sprint }: { sprint: Sprint }) {
  const progress = useSprintProgress(sprint.id)

  return (
    <Card
      className="stage-row"
      style={{ '--accent': sprint.color } as CSSProperties}
    >
      <div className="row-between wrap">
        <div className="row">
          <span className="stage-row__dot" style={{ background: sprint.color }} aria-hidden="true" />
          <div className="stack-sm">
            <Link className="stage-row__title" to={`/sprint/${sprint.id}`}>
              Sprint {sprint.number}. {sprint.title}
            </Link>
            <span className="faint">Semanas {sprint.weekFrom}–{sprint.weekTo}</span>
          </div>
        </div>
        <span className="stage-row__percent">{progress.percent}%</span>
      </div>
      <ProgressBar value={progress.percent} thin />
      <span className="faint">
        {progress.done} de {progress.total} jornadas
      </span>
    </Card>
  )
}
