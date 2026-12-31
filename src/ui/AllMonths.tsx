import type { ReactNode } from 'react'
import { PrintButton } from './PrintButton.tsx'

export function AllMonths({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <div className="page-head no-print">
        <h1>{title}</h1>
        <PrintButton />
      </div>
      {children}
    </>
  )
}
