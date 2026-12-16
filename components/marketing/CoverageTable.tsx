import React from "react"

interface CoverageTableProps {
  headers: string[]
  rows: string[][]
  className?: string
}

export default function CoverageTable({
  headers,
  rows,
  className = "",
}: CoverageTableProps) {
  return (
    <div className={`w-full overflow-x-auto ${className}`}>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-prague-slate/40">
            {headers.map((header, i) => (
              <th
                key={i}
                className="px-4 py-3 text-left font-montserrat text-[11px] uppercase tracking-[0.12em] text-prague-gold"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b border-prague-slate/20 last:border-b-0"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-4 py-3 font-montserrat text-[14px] font-light text-prague-bone/80"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
