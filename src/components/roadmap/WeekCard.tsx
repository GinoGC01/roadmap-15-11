import { Link } from 'react-router-dom'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { RichText } from '../ui/RichText'
import type { Week } from '../../db/types'
import { useWeekProgress } from '../../hooks/useProgress'
import { useDayActions } from '../../hooks/useDayActions'

interface WeekCardProps {
  week: Week
  sprintTitle?: string
}

export function WeekCard({ week, sprintTitle }: WeekCardProps) {
  const progress = useWeekProgress(week.id)
  const { markWeekDone, markWeekUndone } = useDayActions()
  const weekDone = progress.total > 0 && progress.done === progress.total
  const target = {
    id: week.id,
    dayIds: week.days.map((day) => day.id),
    label: `Semana ${week.number}`,
  }

  return (
    <Card className="week-card">
      <div className="row-between wrap">
        <div className="stack-sm">
          <span className="eyebrow">
            Semana {week.number}
            {sprintTitle ? ` · ${sprintTitle}` : ''}
          </span>
          <span className="faint">Qué construís esta semana</span>
          <h3 className="week-card__title">{week.project.text}</h3>
          {week.deliverable ? (
            <p className="muted week-card__objective">
              <RichText raw={week.deliverable.raw} />
            </p>
          ) : null}
        </div>
        <div className="stack-sm">
          <Badge variant={weekDone ? 'solid' : 'soft'}>
            {progress.done}/{progress.total} jornadas
          </Badge>
          <Button
            size="sm"
            variant={weekDone ? 'default' : 'primary'}
            onClick={() => (weekDone ? markWeekUndone(target) : markWeekDone(target))}
          >
            {weekDone ? 'Desmarcar semana' : 'Marcar semana'}
          </Button>
        </div>
      </div>

      {week.fundamentals ? (
        <div className="week-card__fundamentals">
          <span className="faint">Fundamentos</span>
          <p><RichText raw={week.fundamentals.raw} /></p>
        </div>
      ) : null}

      <div className="week-card__deliverable">
        <span className="faint">Entregable del viernes</span>
        <strong>{week.deliverable.text}</strong>
      </div>

      <div className="row-between">
        <span className="faint">{week.days.length} jornadas (Lun–Vie)</span>
        <Link className="link-arrow" to={`/semana/${week.number}`}>
          Abrir semana →
        </Link>
      </div>
    </Card>
  )
}
