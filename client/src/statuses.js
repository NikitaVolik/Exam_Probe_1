export const statuses = [
  {value: 'new', label: 'Новая'},
  {value: 'active', label: 'Машина назначена'},
  {value: 'completed', label: 'Завершено'}
]

export function statusLabel(value) {
  return statuses.find(status => status.value === value)?.label || value
}