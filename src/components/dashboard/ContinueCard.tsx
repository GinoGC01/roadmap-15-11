import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { RichText } from '../../components/ui/RichText'
import { Badge } from '../../components/ui/Badge'
import { ResourceLinks } from '../../components/roadmap/ResourceLinks'
import { useProgressStats } from '../../hooks/useProgress'
import { useDayActions } from '../../hooks/useDayActions'
import { formatMinutes } from '../../utils/format'

export function ContinueCard() {
  const { markDayDone } = useDayActions()
  const { nextPendingDay, nextPendingWeek } = useProgressStats()

  if (!nextPendingDay || !nextPendingWeek) {
    return (
      <Card className="continue">
        <span className="eyebrow">Siguiente paso</span>
        <h3 className="continue__title">Roadmap completo 🎉</h3>
        <p className="muted">No quedan jornadas pendientes. Revisá los entregables y defendé el proyecto.</p>
      </Card>
    )
  }

  return (
    <Card className="continue" accent>
      <div className="row-between wrap">
        <span className="eyebrow">Seguir con</span>
        <Badge variant="outline">Semana {nextPendingWeek.number}</Badge>
      </div>

      <h3 className="continue__title">
        {nextPendingWeek.project.text}
      </h3>

      <p className="continue__text">
        <span className="faint">{nextPendingDay.weekday} · Aprendés · </span>
        <RichText raw={nextPendingDay.learn.raw} />
      </p>
      <p className="continue__text">
        <span className="faint">Hacés · </span>
        <RichText raw={nextPendingDay.task.raw} />
      </p>
      {nextPendingDay.deliverable ? (
        <p className="continue__text">
          <span className="faint">Entregable · </span>
          <RichText raw={nextPendingDay.deliverable.raw} />
        </p>
      ) : null}
      <p className="faint">Tiempo estimado: {formatMinutes(nextPendingDay.estimatedMinutes)}</p>
      {nextPendingDay.resource ? <ResourceLinks links={[nextPendingDay.resource]} /> : null}

      <div className="row wrap">
        <Link className="btn btn--primary" to={`/semana/${nextPendingWeek.number}`}>
          Abrir semana
        </Link>
        <Button
          onClick={() =>
            markDayDone({ id: nextPendingDay.id, label: `${nextPendingDay.weekday} · Semana ${nextPendingWeek.number}` })
          }
        >
          Marcar jornada como hecha
        </Button>
      </div>
    </Card>
  )
}
