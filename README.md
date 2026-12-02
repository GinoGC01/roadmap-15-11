# Ctrl+Map

> Tu roadmap, tecla por tecla.

Interfaz para seguir el roadmap por proyectos de **AI Engineering + Backend** (32 semanas, 240–320 h): sprints, semanas, jornadas (Lun–Vie), entregables, recursos y registro de avance.

- **Fuente de verdad:** `src/db/roadmap.json` (generado desde `roadmap.md`).
- **Persistencia:** `localStorage` (avance por jornada, notas semanales y sprints completados).
- **Recursos:** cada sprint muestra sus links originales (inglés) y su opción en español, accesibles desde la semana y desde el sprint.
- **Jornadas:** cada semana tiene 5 días (Lun–Vie). Cada día indica **qué aprendés** (tema concreto), **qué hacés** (acción), el **entregable** (si aplica), el **tiempo estimado** (1 h 30) y un **recurso específico** (curso/lección, no una portada).
- **Confirmación:** marcar una jornada como hecha pide confirmación en un diálogo; desmarcarla es inmediato (y conserva las notas).
- **Estilo:** neumorphism sobre paleta pastel de libro, tipografía `Source Code Pro`, tema claro/oscuro (o automático según el sistema).
- **View transitions:** transición de página con `<ViewTransition>` de React 19 y revelado circular al cambiar de tema (API nativa del navegador, con fallback y respeto a `prefers-reduced-motion`).
- **Nombre:** centralizado en `src/config/app.ts` (`APP_NAME`, `APP_TAGLINE`).

## Proyecto

El roadmap está organizado alrededor de **Atlas**, una plataforma de conocimiento con IA para equipos de soporte y pymes, con dos vías que avanzan juntas:

- **Vía A:** construir tu propio modelo de IA (mini-GPT, fine-tuning).
- **Vía B:** construir una plataforma B2B monetizable (RAG, agentes, multi-tenant).

## Comandos

```bash
npm install
npm run dev        # servidor de desarrollo
npm run build      # typecheck + build de producción
npm run lint       # eslint
npm run db:build   # regenera src/db/roadmap.json desde roadmap.md
```

## Estructura

```
src/
  components/     UI base (ui/), dominio (roadmap/, dashboard/) y shell (layout/)
  context/        RoadmapContext · ProgressContext · ThemeContext (+ sus providers)
  db/             roadmap.json (core) · types.ts · index.ts (selectores)
  server/querys/  capa de acceso async (hoy contra el JSON, lista para un servidor)
  hooks/          useRoadmap · useProgress · useWeekActions · useTheme · useLocalStorage · useRoadmapSearch
  layouts/        AppLayout (shell con sidebar + topbar)
  routes/         paths.ts + definición de rutas
  pages/          Dashboard · Roadmap · Sprint · Semana · 404
  styles/         theme.css (tokens) · globals.css · components.css · app.css
scripts/
  build-roadmap-db.mjs   parser de roadmap.md → src/db/roadmap.json
```

## Cómo funciona

1. `scripts/build-roadmap-db.mjs` parsea `roadmap.md` (sprints, semanas, proyectos, entregables, hilos transversales, recursos) y genera `src/db/roadmap.json`. Valida 8 sprints / 32 semanas antes de escribir.
2. `src/server/querys/roadmap.ts` expone ese JSON con funciones `async`. Para migrar a un servidor real se reemplazan los cuerpos por `fetch` (mismo contrato).
3. `RoadmapProvider` carga los datos una vez y los comparte; `ProgressProvider` maneja el avance y lo persiste en `localStorage` (`roadmap-ai:progress:v3`).
4. Los hooks (`src/hooks`) concentran la lógica: los componentes solo renderizan.

## Datos guardados

```json
{
  "version": 3,
  "days": { "sem-05-lun": { "done": true, "completedAt": "…" } },
  "weeks": { "sem-05": { "notes": { "understood": "", "blocked": "", "next": "" } } },
  "sprints": { "sprint-02": { "done": false, "completedAt": null, "demoNote": "" } },
  "updatedAt": "…"
}
```

## Rutas

| Ruta | Pantalla |
|---|---|
| `/` | Panel de avance |
| `/roadmap` | Timeline de sprints y semanas |
| `/sprint/:sprintId` | Detalle de un sprint con sus semanas |
| `/semana/:weekNumber` | Semana completa con proyecto, fundamentos, entregable y registro |

El router usa `BrowserRouter`, así que las rutas son URLs reales. En Vercel, `vercel.json` reescribe cualquier ruta a `index.html` para que recargar `/semana/1` (o cualquier ruta profunda) no devuelva 404.

## Parche aplicado

El roadmap incorpora `parches/patch.01.md`: de 28 semanas por disciplina a 32 semanas por proyectos, con ritmo de 1 h 30 por jornada, 8 sprints, Vía A (modelo propio) y Vía B (plataforma B2B Atlas), y una etapa de Mercado (Sprint 8).
