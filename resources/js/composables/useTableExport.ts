export interface CsvColumn<T> {
  key: keyof T | string
  label: string
  format?: (row: T) => string | number
}

export function useTableExport() {
  const escapeCell = (value: unknown): string => {
    const str = String(value ?? '')
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`
    }
    return str
  }

  const exportToCsv = <T extends Record<string, unknown>>(
    rows: T[],
    columns: CsvColumn<T>[],
    filename = 'export.csv',
  ) => {
    const header = columns.map((c) => escapeCell(c.label)).join(',')
    const body = rows.map((row) =>
      columns
        .map((c) => {
          const val = c.format ? c.format(row) : row[c.key as string]
          return escapeCell(val)
        })
        .join(','),
    )

    const csv = '\uFEFF' + [header, ...body].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename.endsWith('.csv') ? filename : `${filename}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return { exportToCsv }
}
