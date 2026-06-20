import { useCallback, useEffect, useRef, useState } from 'react'
import BundleBuilder from './components/BundleBuilder'
import ReviewPanel from './components/ReviewPanel'
import { useBundleBuilder } from './hooks/useBundleBuilder'

export default function App() {
  const builder = useBundleBuilder()
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const showToast = useCallback((message: string) => {
    setToast(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3200)
  }, [])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const handleSave = useCallback(() => {
    const ok = builder.save()
    showToast(
      ok
        ? 'Saved! Your system will be restored when you return.'
        : 'Couldn’t save — check your browser storage settings.',
    )
  }, [builder, showToast])

  const handleCheckout = useCallback(() => {
    showToast('Checkout is a placeholder in this prototype.')
  }, [showToast])

  return (
    <div className="mx-auto max-w-shell">
      {/* Mobile-only page heading */}
      <h1 className="px-4 pb-2 pt-6 text-center text-[28px] font-extrabold text-ink lg:hidden">
        Let&rsquo;s get started!
      </h1>

      <div className="grid grid-cols-1 items-start gap-0 min-[960px]:px-4 py-6  min-[960px]:pb-6 pb-0 xl:grid-cols-[1fr_380px] lg:gap-[34px] lg:px-[60px] lg:py-10">
        <main className="min-w-0">
          <BundleBuilder
            steps={builder.steps}
            openStep={builder.openStep}
            selectedCounts={builder.selectedCounts}
            selectedVariants={builder.selectedVariants}
            getQty={builder.getQty}
            onToggleStep={builder.toggleStep}
            onAdvanceStep={builder.advanceStep}
            onChangeQty={builder.changeQty}
            onSelectVariant={builder.selectVariant}
          />
        </main>

        <aside className="min-[960px]:mt-6 lg:sticky lg:top-6 lg:mt-0">
          <ReviewPanel
            groups={builder.reviewGroups}
            totals={builder.totals}
            onChangeQty={builder.changeQty}
            onSave={handleSave}
            onCheckout={handleCheckout}
          />
        </aside>
      </div>

      {/* Toast */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 transition-all duration-300 ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        {toast && (
          <div className="pointer-events-auto rounded-lg bg-ink px-4 py-2.5 text-[13px] font-medium text-white shadow-lg">
            {toast}
          </div>
        )}
      </div>
    </div>
  )
}
