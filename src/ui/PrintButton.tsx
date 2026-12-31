import { useT } from '../i18n.ts'

export function PrintButton() {
  const t = useT()
  return (
    <button className="primary" title={t.pdfHint} onClick={() => window.print()}>
      {t.pdf}
    </button>
  )
}
