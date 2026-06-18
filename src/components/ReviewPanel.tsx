import { money } from '../lib/format'
import type { ReviewGroup, ReviewLine } from '../types'
import { GuaranteeBadge, TruckIcon } from './Icons'
import QuantityStepper from './QuantityStepper'

interface Totals {
  subtotal: number
  compareTotal: number
  savings: number
  financeMonthly: number
}

interface Props {
  groups: ReviewGroup[]
  totals: Totals
  onChangeQty: (productId: string, variantId: string, delta: number) => void
  onSave: () => void
  onCheckout: () => void
}

export default function ReviewPanel({ groups, totals, onChangeQty, onSave, onCheckout }: Props) {
  const { subtotal, compareTotal, savings, financeMonthly } = totals
  const hasSavings = savings > 0
  const isEmpty = groups.length === 0

  return (
    <div className="rounded-panel bg-panel px-5 pb-5 pt-[22px]">
      <p className="eyebrow text-[11px] [letter-spacing:0.1em]">Review</p>
      <h2 className="mt-1 text-[22px] font-extrabold leading-tight text-ink">Your security system</h2>
      <p className="mt-1.5 text-[12px] leading-normal text-body">
        Review your personalized protection system designed to keep what matters most safe.
      </p>

      {/* Line items grouped by category */}
      <div className="mt-4">
        {isEmpty ? (
          <p className="py-6 text-center text-[13px] text-muted">
            No items selected yet — add some from the builder.
          </p>
        ) : (
          groups.map((group) => (
            <div key={group.stepId} className="mt-1 border-t border-hair pt-2">
              <div className="eyebrow mb-1.5 text-[10px]">{group.label}</div>
              {group.items.map((item) => (
                <ReviewLineRow key={item.key} item={item} onChangeQty={onChangeQty} />
              ))}
            </div>
          ))
        )}

        {/* Shipping — always free in this prototype */}
        <div className="mt-1 border-t border-hair pt-2">
          <div className="flex items-center gap-2 py-1.5">
            <TruckIcon className="shrink-0 text-purple" />
            <span className="flex-1 text-[12px] font-medium text-ink">Fast Shipping</span>
            <span className="flex items-center gap-1.5">
              <s className="text-[11px] text-muted">$5.99</s>
              <span className="text-[12px] font-bold text-purple">FREE</span>
            </span>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="mt-3.5 flex flex-col gap-2.5 border-t border-hair pt-3.5">
        <div className="flex items-start gap-2.5">
          <GuaranteeBadge className="shrink-0" />
          <div className="text-[12px] leading-snug text-body">
            <strong className="mb-0.5 block text-[13px] text-ink">30-day hassle-free returns</strong>
            If you&rsquo;re not totally in love with the product, we will refund you 100%.
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-1.5">
          {financeMonthly > 0 && (
            <span className="rounded-full bg-purple px-2.5 py-1 text-[11px] font-semibold text-white">
              as low as {money(financeMonthly)}/mo
            </span>
          )}
          <div className="ml-auto flex items-baseline gap-2">
            {hasSavings && (
              <s className="text-[14px] text-muted">{money(compareTotal)}</s>
            )}
            <span className="text-[26px] font-extrabold text-ink">{money(subtotal)}</span>
          </div>
        </div>

        {hasSavings && (
          <p className="text-center text-[12px] font-semibold text-savings">
            Congrats! You&rsquo;re saving {money(savings)} on your security bundle!
          </p>
        )}

        <button
          type="button"
          onClick={onCheckout}
          className="mt-0.5 w-full rounded-lg bg-purple py-3.5 text-[15px] font-bold tracking-wide text-white transition-colors hover:bg-purple-dark active:scale-[0.99]"
        >
          Checkout
        </button>

        <button
          type="button"
          onClick={onSave}
          className="w-full py-0.5 text-center text-[12px] font-medium text-body underline hover:text-ink"
        >
          Save my system for later
        </button>
      </div>
    </div>
  )
}

function ReviewLineRow({
  item,
  onChangeQty,
}: {
  item: ReviewLine
  onChangeQty: (productId: string, variantId: string, delta: number) => void
}) {
  const lineTotal = item.price * item.qty
  const lineCompare = (item.comparePrice ?? item.price) * item.qty
  const isFree = item.price === 0
  const showCompare = item.comparePrice != null && lineCompare !== lineTotal

  return (
    <div className="flex items-center gap-2 py-1.5">
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="h-9 w-9 shrink-0 rounded-md border border-hair bg-white object-contain"
      />
      <span className="min-w-0 flex-1 text-[12px] font-medium leading-snug text-ink">
        {item.name}
      </span>

      <QuantityStepper
        value={item.qty}
        onDecrement={() => onChangeQty(item.productId, item.variantId, -1)}
        onIncrement={() => onChangeQty(item.productId, item.variantId, +1)}
        size="review"
        label={`${item.name} quantity`}
      />

      <span className="flex shrink-0 items-baseline gap-1.5 whitespace-nowrap">
        {showCompare && <s className="text-[10px] text-muted">{money(lineCompare)}</s>}
        {isFree ? (
          <span className="text-[12px] font-bold text-purple">FREE</span>
        ) : (
          <span className="text-[12px] font-bold text-purple">
            {money(lineTotal)}
            {item.isMonthly && <span className="text-[10px] font-normal">/mo</span>}
          </span>
        )}
      </span>
    </div>
  )
}
