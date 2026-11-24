import { NavLink } from 'react-router-dom'
import { paths } from '../../routes/paths'
import { useRoadmapSelectors } from '../../hooks/useRoadmap'
import { useCurrentContext } from '../../hooks/useCurrentContext'
import { ThemeSwitcher } from './ThemeSwitcher'
import { APP_NAME, APP_TAGLINE } from '../../config/app'

interface SidebarProps {
  open: boolean
  onNavigate?: () => void
}

export function Sidebar({ open, onNavigate }: SidebarProps) {
  const { sprints } = useRoadmapSelectors()
  const { sprint: currentSprint, week: currentWeek } = useCurrentContext()

  return (
    <aside className={`sidebar${open ? ' sidebar--open' : ''}`}>
      <div className="sidebar__brand">
        <span className="sidebar__logo" aria-hidden="true">
          C+
        </span>
        <div className="stack-sm">
          <strong>{APP_NAME}</strong>
          <span className="faint">{APP_TAGLINE}</span>
        </div>
      </div>

      {currentSprint ? (
        <div className="sidebar__context">
          <span className="eyebrow">Estás en</span>
          <strong className="sidebar__context-title">
            Sprint {currentSprint.number} · {currentSprint.title}
          </strong>
          {currentWeek ? (
            <NavLink
              to={paths.week(currentWeek.number)}
              onClick={onNavigate}
              className="sidebar__context-link"
            >
              Semana {currentWeek.number}
            </NavLink>
          ) : null}
        </div>
      ) : null}

      <nav className="sidebar__nav">
        <NavLink
          to={paths.home}
          end
          onClick={onNavigate}
          className={({ isActive }) => `sidebar__link${isActive ? ' sidebar__link--active' : ''}`}
        >
          <span aria-hidden="true">◈</span> Inicio
        </NavLink>
        <NavLink
          to={paths.roadmap}
          onClick={onNavigate}
          className={({ isActive }) => `sidebar__link${isActive ? ' sidebar__link--active' : ''}`}
        >
          <span aria-hidden="true">≡</span> Roadmap
        </NavLink>

        <span className="eyebrow sidebar__section">Sprints</span>
        {sprints.map((sprint) => {
          const isCurrent = currentSprint?.id === sprint.id

          return (
            <div key={sprint.id} className="sidebar__group">
              <NavLink
                to={paths.sprint(sprint.id)}
                onClick={onNavigate}
                className={`sidebar__link sidebar__link--stage${isCurrent ? ' sidebar__link--active' : ''}`}
              >
                <span className="sidebar__dot" style={{ background: sprint.color }} aria-hidden="true" />
                <span className="sidebar__link-text">
                  Sprint {sprint.number}. {sprint.title}
                </span>
              </NavLink>

              {isCurrent && currentWeek ? (
                <div className="sidebar__sub">
                  <NavLink
                    to={paths.week(currentWeek.number)}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `sidebar__sublink${isActive ? ' sidebar__sublink--active' : ''}`
                    }
                  >
                    Semana {currentWeek.number}
                  </NavLink>
                </div>
              ) : null}
            </div>
          )
        })}
      </nav>

      <div className="sidebar__foot">
        <div className="sidebar__theme">
          <span className="eyebrow">Tema</span>
          <ThemeSwitcher />
        </div>
        <p className="faint">
          Fuente de verdad: <code>src/db/roadmap.json</code>
        </p>
      </div>
    </aside>
  )
}
