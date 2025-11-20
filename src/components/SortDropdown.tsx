'use client'

interface SortDropdownProps {
  onSort: (sort: string) => void
  options: Array<{
    value: string
    label: string
  }>
  defaultValue?: string
}

export default function SortDropdown({ onSort, options, defaultValue }: SortDropdownProps) {
  return (
    <select
      onChange={(e) => onSort(e.target.value)}
      defaultValue={defaultValue}
      className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}