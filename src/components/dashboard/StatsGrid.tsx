import { StatCard } from '../ui/StatCard'
import { useProgressStats } from '../../hooks/useProgress'

export function StatsGrid() {
  const stats = useProgressStats()

  return (
    <div className="stats-grid">
      <StatCard label="Avance global" value={`${stats.percent}%`} hint={`${stats.completedDays} de ${stats.totalDays} jornadas`} accent />
      <StatCard label="Horas estimadas" value={`${stats.hoursDone} h`} hint={`sobre ${stats.hoursTotal} h del plan`} />
      <StatCard
        label="Semanas completadas"
        value={`${stats.completedWeeks} de ${stats.totalWeeks}`}
        hint={`${stats.completedSprints} de ${stats.totalSprints} sprints`}
      />
      <StatCard
        label="Semana actual"
        value={stats.nextPendingWeek ? `Sem ${stats.nextPendingWeek.number}` : '—'}
        hint={stats.nextPendingDay ? `${stats.nextPendingDay.weekday} · ${stats.nextPendingWeek?.project.text ?? ''}` : 'roadmap terminado'}
      />
    </div>
  )
}
