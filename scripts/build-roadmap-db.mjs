/**
 * Genera src/db/roadmap.json a partir de roadmap.md.
 *
 *   node scripts/build-roadmap-db.mjs
 *
 * El JSON resultante es la fuente de verdad de la app: si se edita roadmap.md,
 * hay que volver a correr este script.
 *
 * Estructura esperada de roadmap.md (según patch.01.md):
 *   - Bloque meta: # título, **Perfil objetivo:**, **Objetivo doble:**, **Ritmo:**.
 *   - ## El proyecto con **Nombre:**, **Tagline:**, **Qué es:**, **Impacto:**.
 *   - ## Cómo es cada semana (tabla Día | Qué hacés).
 *   - **Calentamiento de algoritmos (...)**.
 *   - ## Reglas (lista - ).
 *   - ## Hilos transversales (lista - **Tema:** desc).
 *   - ## Sprints (tabla resumen).
 *   - ## Biblioteca base (tabla de recursos).
 *   - Los cursos largos (MIT ...) -> nota de biblioteca.
 *   - ## Sprint n (Sx–Sy): Título
 *       [párrafo opcional: Aviso honesto / teoría]
 *       | Sem | Proyecto aplicado | Fundamentos... | Entregable... |
 *       | N | ... | ... | ... |
 *       **Evaluación de sprint:** ...  | **Evaluación final:** ...
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = path.join(ROOT, 'roadmap.md')
const TARGET = path.join(ROOT, 'src', 'db', 'roadmap.json')

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie']

const SPRINT_COLORS = [
  '#a9c4b1', // 1
  '#aebfd6', // 2
  '#d5b6c4', // 3
  '#c3bce0', // 4
  '#c3d6b8', // 5
  '#dfcda4', // 6
  '#d6bfae', // 7
  '#e6c9b0', // 8
]

/* ------------------------------------------------------------------ */
/* Helpers de markdown inline                                          */
/* ------------------------------------------------------------------ */

const LINK_RE = /\[([^\]]*)\]\(([^)\s]+)\)/g

function extractLinks(raw) {
  return [...raw.matchAll(LINK_RE)].map((m) => ({ label: m[1].trim(), url: m[2] }))
}

function toPlain(raw) {
  return raw
    .replace(LINK_RE, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

function toText(raw) {
  return { raw: raw.trim(), text: toPlain(raw) }
}

function buildBlock(raw) {
  const segments = raw
    .split(/\s\+\s/)
    .map((segment) => {
      const trimmed = segment.trim()
      const explicit = extractLinks(trimmed)
      if (explicit.length > 0) {
        return { text: toPlain(trimmed), links: explicit }
      }
      return { text: toPlain(trimmed), links: [] }
    })
    .filter((segment) => segment.text.length > 0)
  const links = []
  for (const segment of segments) {
    for (const link of segment.links) {
      if (!links.some((l) => l.url === link.url)) links.push(link)
    }
  }
  return { ...toText(raw), links, segments }
}

/* ------------------------------------------------------------------ */
/* Lectura de tablas markdown                                          */
/* ------------------------------------------------------------------ */

function isTableSeparator(line) {
  return /^\|[\s:|-]+\|$/.test(line.trim())
}

function splitRow(line) {
  return line
    .split('|')
    .slice(1, -1)
    .map((cell) => cell.trim())
}

function readTable(startIndex, lines) {
  const rows = []
  let i = startIndex
  while (i < lines.length && lines[i].trim().startsWith('|')) {
    if (!isTableSeparator(lines[i])) rows.push(splitRow(lines[i]))
    i++
  }
  return { rows, nextIndex: i }
}

/* ------------------------------------------------------------------ */
/* Catálogo de recursos específicos por tema                          */
/* (no homepages: curso, lección o playlist concreta)                 */
/* ------------------------------------------------------------------ */

const TOPIC_RESOURCES = [
  [/sql básico|select.*where.*order by.*group by/i, 'SQLBolt · Lecciones 1–5', 'https://sqlbolt.com/lesson/select_queries_introduction'],
  [/join/i, 'SQLBolt · Lecciones con JOIN', 'https://sqlbolt.com/lesson/select_queries_with_joins'],
  [/group by|agregac|count|avg/i, 'SQLBolt · Lecciones 4–5 (agregaciones)', 'https://sqlbolt.com/lesson/select_queries_with_aggregates'],
  [/explain|[ií]ndices/i, 'PostgreSQL · EXPLAIN', 'https://www.postgresql.org/docs/current/using-explain.html'],
  [/transacciones|rollback/i, 'PostgreSQL · Transacciones', 'https://www.postgresql.org/docs/current/tutorial-transactions.html'],
  [/row level security|rls/i, 'PostgreSQL · Row Level Security', 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html'],
  [/sql|select|where|order by/i, 'SQLBolt · Lecciones 1–3 (SELECT)', 'https://sqlbolt.com/lesson/select_queries_introduction'],
  [/pytest/i, 'pytest · Getting Started', 'https://docs.pytest.org/en/stable/getting-started.html'],
  [/subnetting/i, 'Cloudflare · ¿Qué es una subred?', 'https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/'],
  [/estad[ií]stica|descriptiva|at[ií]pico/i, 'Khan Academy · Estadística descriptiva', 'https://es.khanacademy.org/math/statistics-probability/summarizing-quantitative-data'],
  [/hash map|two sum/i, 'NeetCode · Two Sum', 'https://neetcode.io/problems/two-integer-sum'],
  [/[aá]lgebra|producto escalar|norma|matriz|coseno/i, '3Blue1Brown · Esencia del álgebra lineal', 'https://www.3blue1brown.com/topics/linear-algebra'],
  [/pandas/i, 'Kaggle · Pandas', 'https://www.kaggle.com/learn/pandas'],
  [/derivada|gradiente|learning rate/i, '3Blue1Brown · Cálculo', 'https://www.3blue1brown.com/topics/calculus'],
  [/mae|rmse|train\/test|regresi[oó]n/i, 'Google MLCC · Regresión lineal', 'https://developers.google.com/machine-learning/crash-course/linear-regression'],
  [/modelado|claves|primarias|for[aá]neas|constraints|check|unique/i, 'PostgreSQL · Restricciones y claves', 'https://www.postgresql.org/docs/current/ddl-constraints.html'],
  [/auth|jwt/i, 'OWASP · Authentication Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html'],
  [/supertest/i, 'Supertest · Documentación', 'https://github.com/ladjs/supertest'],
  [/linux|contenedor|vol[uú]menes|variables de entorno|docker/i, 'Docker · Get Started', 'https://docs.docker.com/get-started/'],
  [/typescript/i, 'TypeScript Handbook', 'https://www.typescriptlang.org/docs/handbook/intro.html'],
  [/vitest/i, 'Vitest · Guía', 'https://vitest.dev/guide/'],
  [/permisos|procesos|systemd|logs/i, 'Linux Journey · systemd', 'https://linuxjourney.com/lesson/systemd'],
  [/backup/i, 'PostgreSQL · Backup y restauración', 'https://www.postgresql.org/docs/current/backup.html'],
  [/wireshark/i, 'Wireshark · User Guide', 'https://www.wireshark.org/docs/wsug_html_chunked/'],
  [/\bip\b|puertos|dns|tcp|http\/tls/i, 'Cloudflare · ¿Qué es DNS?', 'https://www.cloudflare.com/learning/dns/what-is-dns/'],
  [/grafos|bfs|dfs/i, 'VisuAlgo · Grafos', 'https://visualgo.net/en/graphds'],
  [/scikit-learn/i, 'scikit-learn · Getting Started', 'https://scikit-learn.org/stable/getting_started.html'],
  [/precision|recall|f1|matriz de confusi[oó]n|fuga de datos/i, 'scikit-learn · Evaluación de modelos', 'https://scikit-learn.org/stable/modules/model_evaluation.html'],
  [/explain|[ií]ndices/i, 'PostgreSQL · EXPLAIN', 'https://www.postgresql.org/docs/current/using-explain.html'],
  [/backpropagation|regla de la cadena/i, '3Blue1Brown · Redes neuronales', 'https://www.3blue1brown.com/topics/neural-networks'],
  [/gradiente num[eé]rico/i, 'Karpathy · micrograd', 'https://www.youtube.com/watch?v=VMj-3S1tku0'],
  [/tensores|nn\.module|autograd/i, 'PyTorch · Learn the Basics', 'https://pytorch.org/tutorials/beginner/basics/intro.html'],
  [/entrenamiento vs inferencia|versionado/i, 'PyTorch · Guardar y cargar modelos', 'https://pytorch.org/tutorials/beginner/basics/saveloadrun_tutorial.html'],
  [/tokeniz|embeddings|similitud coseno/i, 'Hugging Face · Tokenizers', 'https://huggingface.co/learn/llm-course/chapter2/1'],
  [/pgvector|vectoriales|vecino m[aá]s cercano/i, 'pgvector · README', 'https://github.com/pgvector/pgvector'],
  [/transformers|atenci[oó]n|q, k, v/i, 'The Illustrated Transformer', 'https://jalammar.github.io/illustrated-transformer/'],
  [/temperature|top-p/i, 'Hugging Face · Cómo generar texto', 'https://huggingface.co/blog/how-to-generate'],
  [/jsonb/i, 'PostgreSQL · Tipo JSON', 'https://www.postgresql.org/docs/current/datatype-json.html'],
  [/chunking|top-k|metadata/i, 'LlamaIndex · Conceptos de RAG', 'https://docs.llamaindex.ai/en/stable/'],
  [/full-text/i, 'PostgreSQL · Full-text search', 'https://www.postgresql.org/docs/current/textsearch.html'],
  [/retrieval|groundedness|ragas/i, 'Ragas · Documentación', 'https://docs.ragas.io/'],
  [/row level security|rls/i, 'PostgreSQL · Row Level Security', 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html'],
  [/transacciones|rollback/i, 'PostgreSQL · Transacciones', 'https://www.postgresql.org/docs/current/tutorial-transactions.html'],
  [/tool use|workflow vs agente/i, 'Anthropic · Tool use', 'https://docs.claude.com/en/agents-and-tools/tool-use/overview'],
  [/owasp.*llm|llm.*owasp/i, 'OWASP · Top 10 para LLMs', 'https://genai.owasp.org/llm-top-10/'],
  [/bullmq/i, 'BullMQ · Documentación', 'https://docs.bullmq.io/'],
  [/idempotencia/i, 'Stripe · Idempotencia', 'https://docs.stripe.com/api/idempotent_requests'],
  [/bloqueos|for update|aislamiento/i, 'PostgreSQL · Locking', 'https://www.postgresql.org/docs/current/explicit-locking.html'],
  [/clean|hexagonal/i, 'Hexagonal Architecture', 'https://alistair.cockburn.us/hexagonal-architecture/'],
  [/code smells|strategy|adapter|repository/i, 'Refactoring Guru · Patrones', 'https://refactoring.guru/design-patterns'],
  [/adrs/i, 'ADR · Architecture Decision Records', 'https://adr.github.io/'],
  [/contract tests/i, 'Pact · Contract Testing', 'https://docs.pact.io/'],
  [/probabilidad condicional|entrop[ií]a cruzada/i, 'Karpathy · Zero to Hero', 'https://karpathy.ai/zero-to-hero.html'],
  [/overfitting|batch size|regularizaci[oó]n/i, 'Google MLCC · Overfitting', 'https://developers.google.com/machine-learning/crash-course/overfitting'],
  [/perplejidad/i, 'Hugging Face · Perplexity', 'https://huggingface.co/docs/transformers/perplexity'],
  [/fine-tuning/i, 'Hugging Face · Fine-tuning', 'https://huggingface.co/docs/transformers/training'],
  [/iaas|paas|saas|regi[oó]n vs zona/i, 'Microsoft Learn · Conceptos cloud', 'https://learn.microsoft.com/es-es/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/'],
  [/vpc|iam|s3|rds|security groups/i, 'AWS · ¿Qué es VPC?', 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html'],
  [/terraform/i, 'Terraform · AWS Get Started', 'https://developer.hashicorp.com/terraform/tutorials/aws-get-started'],
  [/github actions/i, 'GitHub Actions · Docs', 'https://docs.github.com/en/actions'],
  [/opentelemetry|trazas/i, 'OpenTelemetry · Getting Started', 'https://opentelemetry.io/docs/getting-started/'],
  [/prometheus|grafana|m[eé]tricas/i, 'Prometheus · First steps', 'https://prometheus.io/docs/introduction/first_steps/'],
  [/k6|prueba de carga/i, 'k6 · Documentación', 'https://grafana.com/docs/k6/latest/'],
  [/pg_stat_statements/i, 'PostgreSQL · pg_stat_statements', 'https://www.postgresql.org/docs/current/pgstatstatements.html'],
  [/owasp top 10/i, 'OWASP · Top 10', 'https://owasp.org/www-project-top-ten/'],
  [/postmortem/i, 'Google SRE · Postmortem Culture', 'https://sre.google/sre-book/postmortem-culture/'],
]

function resourceForTopic(topic) {
  if (!topic) return null
  for (const [pattern, label, url] of TOPIC_RESOURCES) {
    if (pattern.test(topic)) return { label, url }
  }
  return null
}

/* ------------------------------------------------------------------ */
/* Parsing                                                              */
/* ------------------------------------------------------------------ */

const markdown = fs.readFileSync(SOURCE, 'utf8')
const lines = markdown.split(/\r?\n/)

const meta = {
  title: '',
  profile: '',
  objectiveDouble: null,
  pace: {
    daysPerWeek: 5,
    hoursPerDay: 1.5,
    hoursPerWeekMax: 2,
    totalHoursMin: 240,
    totalHoursMax: 320,
  },
  journey: [],
  warmup: null,
  rules: [],
  threads: [],
  library: [],
  libraryNote: null,
  sprintSummary: [],
  sprintResources: [],
  project: null,
}

const sprints = []

let currentSprint = null
let section = null
let i = 0

function newSprint(number, title, weekFrom, weekTo) {
  return {
    id: `sprint-${String(number).padStart(2, '0')}`,
    number,
    title,
    weekFrom,
    weekTo,
    color: null,
    note: null,
    evaluation: null,
    weeks: [],
  }
}

function addWeekToSprint(sprint, weekNumber, project, fundamentals, deliverable) {
  sprint.weeks.push({
    id: `sem-${String(weekNumber).padStart(2, '0')}`,
    number: weekNumber,
    project: buildBlock(project),
    fundamentals: fundamentals ? buildBlock(fundamentals) : null,
    deliverable: buildBlock(deliverable),
  })
}

while (i < lines.length) {
  const line = lines[i]

  // Cabecera de sprint: ## Sprint 1 (S1–4): Título
  const sprintMatch = line.match(/^## Sprint (\d+) \((S\d+)[–-](\d+)\):\s*(.+)$/)
  if (sprintMatch) {
    const number = Number(sprintMatch[1])
    const weekFrom = Number(sprintMatch[2].slice(1))
    const weekTo = Number(sprintMatch[3])
    currentSprint = newSprint(number, sprintMatch[4].trim(), weekFrom, weekTo)
    sprints.push(currentSprint)
    section = 'sprint'
    i++
    continue
  }

  // Secciones de nivel ##
  if (line.startsWith('## ')) {
    currentSprint = null
    section = line.slice(3).trim()
    i++
    continue
  }

  // Secciones de nivel ### (anexo: criterio, recursos por sprint, etc.)
  if (line.startsWith('### ')) {
    section = line.slice(4).trim()
    i++
    continue
  }

  // Tablas
  if (line.startsWith('|')) {
    const { rows, nextIndex } = readTable(i, lines)
    i = nextIndex

    if (rows.length === 0) continue

    const firstCell = (rows[0][0] ?? '').trim()

    if (section === 'Sprints') {
      // Tabla resumen de sprints: | Sprint | Semanas | Proyecto | Vía |
      for (const row of rows) {
        if (row[0] === 'Sprint') continue
        meta.sprintSummary.push({
          number: Number(row[0].split('.')[0]),
          title: row[0].split('.').slice(1).join('.').trim(),
          weeks: row[1],
          project: row[2],
          track: row[3],
        })
      }
    } else if (section === 'Cómo es cada semana') {
      for (const row of rows) {
        if (row[0] === 'Día' || row[0] === 'Dia') continue
        meta.journey.push({ weekday: row[0], description: toText(row[1]) })
      }
    } else if (section === 'Biblioteca base (cursos largos; en las tablas "L" = número de clase)') {
      for (const row of rows) {
        if (row[0] === 'Recurso') continue
        meta.library.push({
          name: row[0],
          description: toText(row[2]),
          links: extractLinks(row[1]).map((l) => ({ label: l.label, url: l.url })),
        })
      }
    } else if (section === 'Recursos por sprint') {
      // Tabla del anexo: | Sprint | Original (inglés) | Opción en español |
      for (const row of rows) {
        if (row[0] === 'Sprint') continue
        const sprintNumber = Number((row[0] ?? '').replace(/[^0-9]/g, ''))
        if (!sprintNumber) continue
        meta.sprintResources.push({
          sprint: sprintNumber,
          original: buildBlock(row[1] ?? ''),
          spanish: buildBlock(row[2] ?? ''),
        })
      }
    } else if (currentSprint && firstCell === 'Sem') {
      // Tabla semanal de un sprint.
      // Formato normal: | Sem | Proyecto | Fundamentos | Entregable |  (4 columnas)
      // Sprint 8 (Mercado): | Sem | Proyecto | Entregable |  (3 columnas, sin Fundamentos)
      for (const row of rows) {
        if ((row[0] ?? '').trim() === 'Sem') continue
        const weekNumber = Number(row[0])
        const project = row[1] ?? ''
        const hasFundamentals = row.length >= 4 && (row[2] ?? '').trim().length > 0
        const fundamentals = hasFundamentals ? row[2] : null
        const deliverable = hasFundamentals ? (row[3] ?? '') : (row[2] ?? '')
        addWeekToSprint(currentSprint, weekNumber, project, fundamentals, deliverable)
      }
    }
    continue
  }

  const trimmed = line.trim()

  // Meta del encabezado
  if (trimmed.startsWith('**Perfil objetivo:**')) {
    meta.profile = trimmed.slice('**Perfil objetivo:**'.length).trim()
    i++
    continue
  }

  if (trimmed.startsWith('**Objetivo doble:**')) {
    meta.objectiveDouble = trimmed.slice('**Objetivo doble:**'.length).trim()
    i++
    continue
  }

  if (trimmed.startsWith('**Ritmo:**')) {
    const paceText = trimmed.slice('**Ritmo:**').trim()
    const days = paceText.match(/(\d+)\s*jornadas/)
    // Captura "1 h 30" o "2 h" o "1.5 h"
    const dayMatch = paceText.match(/(\d+(?:[.,]\d+)?)\s*h(?:\s*(\d+))?/i)
    const dayMax = paceText.match(/hasta\s*(\d+(?:[.,]\d+)?)\s*h/i)
    const totalRange = paceText.match(/(\d+)\s*a\s*(\d+)\s*h/i)
    const totalSingle = paceText.match(/\*\*Carga total:\*\*\s*(\d+)\s*h/i)
    if (days) meta.pace.daysPerWeek = Number(days[1])
    if (dayMatch) {
      const hours = Number(dayMatch[1].replace(',', '.'))
      const minutes = dayMatch[2] ? Number(dayMatch[2]) : 0
      meta.pace.hoursPerDay = hours + minutes / 60
    }
    if (dayMax) meta.pace.hoursPerWeekMax = Number(dayMax[1].replace(',', '.'))
    if (totalRange) {
      meta.pace.totalHoursMin = Number(totalRange[1])
      meta.pace.totalHoursMax = Number(totalRange[2])
    }
    if (totalSingle) meta.pace.totalHoursMin = meta.pace.totalHoursMax = Number(totalSingle[1])
    i++
    continue
  }

  // Bloque El proyecto
  if (section === 'El proyecto' && !currentSprint) {
    if (trimmed.startsWith('**Nombre:**')) {
      meta.project = meta.project || {}
      meta.project.name = trimmed.slice('**Nombre:**'.length).trim()
      i++
      continue
    }
    if (trimmed.startsWith('**Tagline:**')) {
      meta.project = meta.project || {}
      meta.project.tagline = trimmed.slice('**Tagline:**'.length).trim()
      i++
      continue
    }
    if (trimmed.startsWith('**Qué es:**')) {
      meta.project = meta.project || {}
      meta.project.description = buildBlock(trimmed.slice('**Qué es:**'.length))
      i++
      continue
    }
    if (trimmed.startsWith('**Impacto:**')) {
      meta.project = meta.project || {}
      meta.project.impact = toText(trimmed.slice('**Impacto:**'.length))
      i++
      continue
    }
  }

  // Nota de biblioteca
  if (trimmed.startsWith('Los cursos largos (MIT') && meta.libraryNote === null) {
    meta.libraryNote = buildBlock(trimmed)
    i++
    continue
  }

  // Calentamiento
  if (trimmed.startsWith('**Calentamiento de algoritmos')) {
    meta.warmup = buildBlock(trimmed)
    i++
    continue
  }

  // Reglas
  if (section === 'Reglas' && trimmed.startsWith('- ')) {
    meta.rules.push(toText(trimmed.slice(2)))
    i++
    continue
  }

  // Hilos transversales
  if (section === 'Hilos transversales' && trimmed.startsWith('- ')) {
    const body = trimmed.slice(2)
    // Formato: **Nombre:** descripción  o  Nombre: descripción
    let name = ''
    let descRaw = body
    const boldMatch = body.match(/^\*\*([^*]+):\*\*\s*(.*)$/)
    if (boldMatch) {
      name = boldMatch[1].trim()
      descRaw = boldMatch[2]
    } else {
      const plainMatch = body.match(/^([^:]+):\s*(.*)$/)
      if (plainMatch) {
        name = plainMatch[1].trim()
        descRaw = plainMatch[2]
      }
    }
    const description = toText(descRaw)
    const id = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
    meta.threads.push({ id, name, description })
    i++
    continue
  }

  // Evaluaciones de sprint: **Evaluación del sprint:** ...  /  **Evaluación final:** ...
  // (Se revisa ANTES del párrafo de nota, para no tragarse la línea de evaluación.)
  const evaluationMatch = trimmed.match(/^\*\*Evaluaci[oó]n (?:(?:de|del)\s+sprint|final):\*\*\s*(.*)$/)
  if (evaluationMatch && currentSprint) {
    currentSprint.evaluation = {
      title: trimmed.startsWith('**Evaluación final:**') ? 'Evaluación final' : 'Evaluación de sprint',
      ...toText(evaluationMatch[1]),
    }
    i++
    continue
  }

  // Separador de sección: ignorar
  if (trimmed === '---') {
    i++
    continue
  }

  // Párrafos dentro de un sprint (nota de sprint: teoría / aviso honesto)
  if (currentSprint && trimmed && !trimmed.startsWith('#') && currentSprint.note === null) {
    currentSprint.note = buildBlock(trimmed)
    i++
    continue
  }

  i++
}

// Colores de sprint
for (const s of sprints) {
  s.color = SPRINT_COLORS[s.number - 1] ?? '#aebfd6'
}

/* ------------------------------------------------------------------ */
/* Días por semana                                                     */
/* ------------------------------------------------------------------ */

const WEEKDAY_NAMES = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie']

function dayId(weekId, weekday) {
  const slug = weekday
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
  return `${weekId}-${slug}`
}

/** Nombre corto del proyecto de la semana (primera cláusula). */
function shortProject(week) {
  const text = week.project.text
  const first = text.split(/[,:]/)[0].trim()
  return first.length > 0 ? first : text
}

/** Nombre corto del entregable (código entre backticks o primera cláusula). */
function shortDeliverable(week) {
  const code = week.deliverable.raw.match(/^\s*`([^`]+)`\s*:/)
  if (code) return `\`${code[1]}\``
  const first = week.deliverable.text.split(/[,:]/)[0].trim()
  return first.length > 0 ? first : week.deliverable.text
}

/** Separa los fundamentos de la semana en temas. */
function splitTopics(fundamentals) {
  if (!fundamentals) return []
  return fundamentals
    .split(/;/)
    .map((topic) => topic.trim())
    .filter(Boolean)
}

/** Acción concreta de cada día, según el ritmo semanal. */
function dayAction(index, project, deliverable) {
  switch (index) {
    case 0:
      return `Leé o mirá el recurso y escribí el README.md de ${deliverable}.`
    case 1:
      return `Arrancá «${project}» aplicando lo aprendido.`
    case 2:
      return `Seguí «${project}» y practicá lo aprendido.`
    case 3:
      return `Terminá «${project}» y anotá qué te trabó.`
    default:
      return `Tests, README final ("qué aprendí y qué falló") y demo. Entregá ${deliverable}.`
  }
}

for (const s of sprints) {
  const resources = meta.sprintResources.find((r) => r.sprint === s.number) ?? null
  for (const w of s.weeks) {
    const topics = splitTopics(w.fundamentals?.text ?? '')
    const project = shortProject(w)
    const deliverable = shortDeliverable(w)

    w.days = WEEKDAY_NAMES.map((weekday, index) => {
      const isClosing = index === 4
      const topic = isClosing ? null : (topics[index] ?? null)
      const learn = isClosing
        ? 'Cierre de la semana: repaso y entrega'
        : (topic ?? 'Práctica de los temas de la semana')
      // En días de práctica se reutiliza el recurso del tema principal de la semana.
      const resourceTopic = isClosing ? null : (topic ?? topics[0] ?? null)
      const catalog = resourceTopic ? resourceForTopic(resourceTopic) : null
      const fallback = isClosing
        ? null
        : (resources?.original.links[index] ?? resources?.spanish.links[index] ?? null)
      const dayDeliverable = [
        null,
        `Avance del entregable: ${deliverable}`,
        `Avance del entregable: ${deliverable}`,
        `Avance del entregable: ${deliverable}`,
        `Entregable: ${deliverable}`,
      ][index]

      return {
        id: dayId(w.id, weekday),
        weekday,
        weekdayIndex: index + 1,
        learn: toText(learn),
        task: toText(dayAction(index, project, deliverable)),
        deliverable: dayDeliverable ? toText(dayDeliverable) : null,
        estimatedMinutes: 90,
        resource: catalog ?? fallback,
      }
    })
  }
}

/* ------------------------------------------------------------------ */
/* Validación                                                          */
/* ------------------------------------------------------------------ */

const weekCount = sprints.reduce((acc, s) => acc + s.weeks.length, 0)

const problems = []
if (sprints.length !== 8) problems.push(`se esperaban 8 sprints y hay ${sprints.length}`)
if (weekCount !== 32) problems.push(`se esperaban 32 semanas y hay ${weekCount}`)
for (const s of sprints) {
  if (s.weeks.length !== 4) problems.push(`${s.id} tiene ${s.weeks.length} semanas (se esperan 4)`)
  for (const wk of s.weeks) {
    if (!wk.project.text) problems.push(`${wk.id} sin proyecto`)
    if (!wk.deliverable.text) problems.push(`${wk.id} sin entregable`)
  }
}

if (problems.length > 0) {
  console.error('Validación fallida:')
  for (const problem of problems) console.error('  -', problem)
  process.exit(1)
}

/* ------------------------------------------------------------------ */
/* Escritura                                                           */
/* ------------------------------------------------------------------ */

const payload = {
  version: 3,
  generatedFrom: 'roadmap.md',
  meta: {
    ...meta,
    title: 'Roadmap por proyectos: AI Engineering + Backend (32 semanas, sin plazo fijo)',
  },
  sprints,
}

fs.mkdirSync(path.dirname(TARGET), { recursive: true })
fs.writeFileSync(TARGET, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')

console.log(`roadmap.json generado en ${path.relative(ROOT, TARGET)}`)
console.log(`  ${sprints.length} sprints · ${weekCount} semanas · hilos: ${meta.threads.length}`)
