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
    <div className='rounded-panel font-gilroy-medium bg-panel pt-4'>
      <p className="eyebrow text-sm px-[15px] text-label">Review</p>
      <div className="px-5 pb-8 pt-5">
        <h2 className="text-[22px] font-sans text-ink">Your security system</h2>
        <p className="mt-1.5 text-sm !leading-tight text-ink/75">
          Review your personalized protection system designed to keep what matters most safe.
        </p>

        {/* Line items grouped by category */}
        <div className="mt-2.5">
          {isEmpty ? (
            <p className="py-6 text-center text-[13px] text-muted">
              No items selected yet — add some from the builder.
            </p>
          ) : (
            groups.map((group) => (
              <div key={group.stepId} className="border-t border-divider pt-4 pb-2.5">
                <div className="eyebrow mb-2 text-xs text-review-label leading-4 font-gilroy-regular">{group.label}</div>
                <div className='flex flex-col gap-3'>
                  {group.items.map((item) => (
                    <ReviewLineRow key={item.key} item={item} onChangeQty={onChangeQty} />
                  ))}
                </div>
              </div>
            ))
          )}

          {/* Shipping — always free in this prototype */}
          <div className="border-t border-divider pt-4">
            <div className="flex items-center justify-between gap-4">
              <div className='flex items-center gap-2 flex-1'>
                <TruckIcon className="shrink-0 text-purple" />
                <span className="flex-1 text-sm leading-4 font-gilroy-medium text-dark-ink shrink">Fast Shipping</span>
              </div>
              <span className="flex flex-col items-center text-sm leading-4">
                <s className="font-gilroy-medium text-price-difference">$5.99</s>
                <span className="font-sans text-purple">FREE</span>
              </span>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-2.5 flex flex-col gap-2">
          <div className="flex items-start gap-2.5">
            <GuaranteeBadge className="shrink-0" />
            <div className="text-lg text-ink font-gilroy-regular flex flex-col gap-0.5">
              <span className="block font-sans">30-day hassle-free returns</span>
              <span>
                If you're not totally in love with the product, we will refund you 100%.
              </span>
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
    <div className="flex items-center justify-between gap-4">
      <div className='flex items-center gap-3 flex-1'>
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-10 w-10 shrink-0 rounded-md bg-white object-contain"
        />
        <span className="min-w-0 text-md font-gilroy-medium leading-4 text-ink shrink">
          {item.name}
          {item.isRequired && ' (Required)'}
        </span>
        {!item.isMonthly && (
          <div className='flex flex-1 justify-end'>
            <QuantityStepper
              value={item.qty}
              onDecrement={() => onChangeQty(item.productId, item.variantId, -1)}
              onIncrement={() => onChangeQty(item.productId, item.variantId, +1)}
              size="review"
              label={`${item.name} quantity`}
              locked={item.isRequired}
              buttonClassName='bg-white disabled:border disabled:border-divider disabled:bg-[#F1F1F2] disabled:hover:bg-[#F1F1F2] [&:disabled>svg>path]:fill-muted'
            />
          </div>
        )}
      </div>

      <span className="flex flex-col shrink-0 items-baseline whitespace-nowrap leading-4 text-sm ">
        {showCompare && <s className="font-gilroy-medium text-price-difference">{money(lineCompare)} {item.isMonthly && '/mo'}</s>}
        {isFree ? (
          <span className="font-sans text-purple">FREE</span>
        ) : (
          <span className="font-sans text-purple">
            {money(lineTotal)}
            {item.isMonthly && <span className="">/mo</span>}
          </span>
        )}
      </span>
    </div>
  )
}
