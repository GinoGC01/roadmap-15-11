export interface ResourceLink {
  label: string
  url: string
}

/** Texto con su versión en markdown original, para render inline. */
export interface RichText {
  raw: string
  text: string
}

export interface TextSegment {
  text: string
  links: ResourceLink[]
}

/** Bloque de texto con links resueltos y segmentos por recurso. */
export interface TextBlock extends RichText {
  links: ResourceLink[]
  segments: TextSegment[]
}

export interface JourneyBlock {
  weekday: string
  description: RichText
}

export interface Thread {
  id: string
  name: string
  description: RichText
}

export interface LibraryEntry {
  name: string
  description: RichText
  links: ResourceLink[]
}

export interface SprintSummary {
  number: number
  title: string
  weeks: string
  project: string
  track: string
}

export interface SprintResource {
  sprint: number
  original: TextBlock
  spanish: TextBlock
}

export interface RoadmapMeta {
  title: string
  profile: string
  objectiveDouble: string | null
  pace: {
    daysPerWeek: number
    hoursPerDay: number
    hoursPerWeekMax: number
    totalHoursMin: number
    totalHoursMax: number
  }
  journey: JourneyBlock[]
  warmup: TextBlock | null
  rules: RichText[]
  threads: Thread[]
  library: LibraryEntry[]
  libraryNote: TextBlock | null
  sprintSummary: SprintSummary[]
  sprintResources: SprintResource[]
  project: {
    name: string
    tagline: string
    description: TextBlock
    impact: RichText
  } | null
}

export interface Deliverable {
  names: string[]
  label: string
  isFinal: boolean
  why: RichText | null
  impact: RichText | null
  reflects: RichText | null
  steps: RichText[]
}

export interface Week {
  id: string
  number: number
  project: TextBlock
  fundamentals: TextBlock | null
  deliverable: TextBlock
  days: Day[]
}

export interface Day {
  id: string
  weekday: string
  weekdayIndex: number
  learn: RichText
  task: RichText
  deliverable: RichText | null
  estimatedMinutes: number
  resource: ResourceLink | null
}

export interface SprintEvaluation extends RichText {
  title: string
}

export interface Sprint {
  id: string
  number: number
  title: string
  weekFrom: number
  weekTo: number
  color: string
  note: TextBlock | null
  evaluation: SprintEvaluation | null
  weeks: Week[]
}

export interface Roadmap {
  version: number
  generatedFrom: string
  meta: RoadmapMeta
  sprints: Sprint[]
}
