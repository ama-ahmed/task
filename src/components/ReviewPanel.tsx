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
    <div className='min-[960px]:rounded-panel font-gilroy-medium bg-panel pt-4'>
      <section className='grid grid-cols-1 min-[960px]:max-[1280px]:grid-cols-2'>
        <div className='min-[960px]:max-[1280px]:pb-8'>
          <p className="eyebrow text-sm px-[15px] text-label min-[960px]:max-[1280px]:hidden">Review</p>
          <div className="px-5 pt-5">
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

          </div>
        </div>
        {/* Summary */}
        <div className="mt-2.5 min-[960px]:max-[1280px]:mt-5 flex flex-col gap-2.5 pb-8 px-5">
          <div className='flex min-[960px]:max-[1280px]:flex-col gap-2.5 justify-between'>
            <div className="flex items-start gap-6">
              <GuaranteeBadge className="shrink-0 min-[960px]:max-[1280px]:h-32 min-[960px]:max-[1280px]:w-32" />
              <div className="hidden min-[960px]:max-[1280px]:flex flex-col gap-3 text-md text-ink font-gilroy-regular my-auto">
                <span className="block font-sans">30-day hassle-free returns</span>
                <span>
                  If you're not totally in love with the product, we will refund you 100%.
                </span>
              </div>
            </div>

            <div className="flex flex-col min-[960px]:max-[1280px]:flex-row min-[960px]:max-[1280px]:items-center items-end justify-evenly">
              {financeMonthly > 0 && (
                <span className="rounded-[3px] bg-purple p-1.5 text-xs font-gilroy-medium text-white">
                  as low as {money(financeMonthly)}/mo
                </span>
              )}
              <div className="ml-auto flex items-baseline gap-2">
                {hasSavings && (
                  <s className="text-lg min-[960px]:max-[1280px]:text-[22px] leading-5 text-price-difference font-gilroy-medium">{money(compareTotal)}</s>
                )}
                <span className="text-2xl min-[960px]:max-[1280px]:text-[28px] leading-8 text-purple font-gilroy-bold">{money(subtotal)}</span>
              </div>
            </div>
          </div>
          <div className='flex flex-col gap-0.5'>
            {hasSavings && (
              <p className="text-center text-xs min-[960px]:max-[1280px]:text-sm font-semibold text-teal">
                Congrats! You're saving {money(savings)} on your security bundle!
              </p>
            )}

            <button
              type="button"
              onClick={onCheckout}
              className="mt-0.5 w-full rounded-lg bg-purple py-3.5 text-base font-bold tracking-wide text-white transition-colors hover:bg-purple-dark active:scale-[0.99]"
            >
              Checkout
            </button>
          </div>


          <button
            type="button"
            onClick={onSave}
            className="w-full py-0.5 text-center text-sm leading-tight font-medium text-label underline italic font-gilroy-regular hover:text-ink"
          >
            Save my system for later
          </button>
        </div>
      </section>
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
