/** Склоняет слово по числу: plural(3, 'проект', 'проекта', 'проектов') → 'проекта'. */
export function plural(count: number, one: string, few: string, many: string) {
  const tail = count % 100
  if (tail > 10 && tail < 20) return many
  switch (count % 10) {
    case 1: return one
    case 2:
    case 3:
    case 4: return few
    default: return many
  }
}
