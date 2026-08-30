// Single source of truth for the project lifecycle.
// Imported by the bauProject schema and by the desk structure so that the
// status filters in the Studio can never drift from the allowed values.
export const projectStatuses = [
  { value: 'planning', title: 'In Planung' },
  { value: 'approved', title: 'Genehmigt' },
  { value: 'construction', title: 'Im Bau' },
  { value: 'completed', title: 'Fertiggestellt' },
  { value: 'onHold', title: 'Ruhend' },
]

export const projectStatusList = projectStatuses.map(({ value, title }) => ({
  value,
  title,
}))

export const projectStatusTitles = projectStatuses.reduce(
  (acc, { value, title }) => ({ ...acc, [value]: title }),
  {}
)

export default projectStatuses
