/**
 * Data Table Component
 * 
 * Reusable table component for admin data display.
 */

import React from 'react'
import { motion } from 'framer-motion'

/**
 * DataTable Component
 */
const DataTable = ({ 
  columns, 
  data, 
  onRowClick,
  emptyMessage = 'No data available',
  loading = false 
}) => {
  if (loading) {
    return (
      <div className="glass-card p-8 text-center">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-dark-400 mt-4">Loading...</p>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div className="glass-card p-8 text-center">
        <p className="text-dark-400">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              {columns.map((column, index) => (
                <th
                  key={index}
                  className={`px-6 py-4 text-left text-sm font-semibold text-dark-300 ${column.className || ''}`}
                  style={{ width: column.width }}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <motion.tr
                key={row.id || rowIndex}
                className={`
                  border-b border-white/5 last:border-0
                  ${onRowClick ? 'cursor-pointer hover:bg-white/5' : ''}
                  transition-colors
                `}
                onClick={() => onRowClick && onRowClick(row)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: rowIndex * 0.05 }}
              >
                {columns.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className={`px-6 py-4 text-sm ${column.cellClassName || ''}`}
                  >
                    {column.render ? column.render(row) : row[column.accessor]}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DataTable
