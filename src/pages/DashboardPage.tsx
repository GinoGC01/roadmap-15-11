import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { ProgressRing } from '../components/ui/ProgressRing'
import { ContinueCard } from '../components/dashboard/ContinueCard'
import { StatsGrid } from '../components/dashboard/StatsGrid'
import { SprintProgressList } from '../components/dashboard/SprintProgressList'
import { Section } from '../components/ui/Section'
import { RichText } from '../components/ui/RichText'
import { useProgressStats } from '../hooks/useProgress'
import { useRoadmap, useRoadmapSelectors } from '../hooks/useRoadmap'
import { APP_NAME, APP_TAGLINE } from '../config/app'

export function DashboardPage() {
  const stats = useProgressStats()
  const { sprints } = useRoadmapSelectors()
  const { roadmap } = useRoadmap()

  if (!roadmap) return null

  return (
    <div className="page">
      <header className="page__head">
        <span className="eyebrow">
          {APP_NAME} · {APP_TAGLINE}
        </span>
        <h1 className="page__title">Tu recorrido</h1>
        <p className="muted page__lead">{roadmap.meta.profile}</p>
      </header>

      {roadmap.meta.project && (
        <Card className="dashboard__project" accent>
          <div className="project__head">
            <span className="eyebrow">El proyecto</span>
            <h2 className="project__title">{roadmap.meta.project.name}</h2>
            <span className="project__tagline">{roadmap.meta.project.tagline}</span>
          </div>
          <p className="project__description">
            <RichText raw={roadmap.meta.project.description.raw} />
          </p>
          <div className="project__impact">
            <span className="eyebrow">Impacto</span>
            <p><RichText raw={roadmap.meta.project.impact.raw} /></p>
          </div>
          <div className="project__tracks">
            <span className="eyebrow">Dos vías</span>
            <div className="tracks">
              <span className="track">Vía A · Modelo propio de IA</span>
              <span className="track">Vía B · Plataforma B2B Atlas</span>
            </div>
          </div>
        </Card>
      )}

      <div className="dashboard">
        <div className="stack dashboard__main">
          <ContinueCard />
          <StatsGrid />
        </div>

        <Card className="dashboard__ring">
          <ProgressRing value={stats.percent} size={150} thickness={14}>
            <strong className="ring__value">{stats.percent}%</strong>
            <span className="faint">avance</span>
          </ProgressRing>
          <div className="stack-sm center">
            <span className="faint">
              {stats.completedWeeks} de {stats.totalWeeks} semanas
            </span>
            <span className="faint">
              {stats.hoursDone} h de {stats.hoursTotal} h
            </span>
            <Link className="link-arrow" to="/roadmap">
              Ver roadmap →
            </Link>
          </div>
        </Card>
      </div>

      <Section title="Avance por sprint" eyebrow="Roadmap">
        <SprintProgressList sprints={sprints} />
      </Section>

      <Section title="Cómo es cada semana" eyebrow="Ritmo" className="page__section">
        <div className="journey">
          {roadmap.meta.journey.map((block) => (
            <Card key={block.weekday} className="journey__card">
              <span className="eyebrow">{block.weekday}</span>
              <strong>{block.weekday}</strong>
              <p className="muted">
                <RichText raw={block.description.raw} />
              </p>
            </Card>
          ))}
          {roadmap.meta.warmup && (
            <Card inset className="warmup">
              <span className="eyebrow">Calentamiento</span>
              <p><RichText raw={roadmap.meta.warmup.raw} /></p>
            </Card>
          )}
        </div>

        <Card inset className="rules">
          <span className="eyebrow">Reglas</span>
          <ul className="rules__list">
            {roadmap.meta.rules.map((rule) => (
              <li key={rule.raw}>
                <RichText raw={rule.raw} />
              </li>
            ))}
          </ul>
        </Card>
      </Section>
    </div>
  )
}
