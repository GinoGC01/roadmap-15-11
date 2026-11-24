export const paths = {
  home: '/',
  roadmap: '/roadmap',
  sprint: (sprintId: string) => `/sprint/${sprintId}`,
  week: (weekNumber: number | string) => `/semana/${weekNumber}`,
}
