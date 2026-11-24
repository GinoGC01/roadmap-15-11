import { Link } from 'react-router-dom'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { RichText } from '../ui/RichText'
import type { Sprint, Week } from '../../db/types'
import { useWeekProgress } from '../../hooks/useProgress'
import { useDayActions } from '../../hooks/useDayActions'

interface WeekBlockProps {
  week: Week
  sprint: Sprint
}

export function WeekBlock({ week, sprint }: WeekBlockProps) {
  const progress = useWeekProgress(week.id)
  const { markWeekDone, markWeekUndone } = useDayActions()
  const weekDone = progress.total > 0 && progress.done === progress.total
  const target = {
    id: week.id,
    dayIds: week.days.map((day) => day.id),
    label: `Semana ${week.number}`,
  }

  return (
    <Card className={`week-block${weekDone ? ' week-block--done' : ''}`} accent>
      <div className="week-block__head">
        <div className="grow stack-sm">
          <span className="eyebrow">
            Semana {week.number} · {sprint.title}
          </span>
          <span className="faint">Qué construís esta semana</span>
          <strong className="week-block__title">{week.project.text}</strong>
        </div>
        <div className="week-block__meta">
          <span className="week-block__percent">
            {progress.done}/{progress.total} jornadas
          </span>
          <span className={`week-block__chevron${weekDone ? ' week-block__chevron--done' : ''}`} aria-hidden="true">
            {weekDone ? '✓' : '○'}
          </span>
        </div>
      </div>

      {week.fundamentals ? (
        <div className="stack">
          <div className="stack-sm">
            <span className="eyebrow">Fundamentos</span>
            <p className="muted"><RichText raw={week.fundamentals.raw} /></p>
          </div>
          <div className="stack-sm">
            <span className="eyebrow">Entregable del viernes</span>
            <p className="muted"><RichText raw={week.deliverable.raw} /></p>
          </div>
        </div>
      ) : null}

      <div className="row-between wrap">
        <Button
          size="sm"
          variant={weekDone ? 'default' : 'primary'}
          onClick={() => (weekDone ? markWeekUndone(target) : markWeekDone(target))}
        >
          {weekDone ? 'Desmarcar semana' : 'Marcar semana'}
        </Button>
        <Link className="link-arrow" to={`/semana/${week.number}`}>
          Abrir semana →
        </Link>
      </div>
    </Card>
  )
}
