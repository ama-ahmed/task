import type { Product, Step } from '../types'
import { ChevronDownIcon, ChevronUpIcon, StepIcon } from './Icons'
import ProductCard from './ProductCard'

interface Props {
  step: Step
  totalSteps: number
  isOpen: boolean
  selectedCount: number
  selectedVariants: Record<string, string>
  getQty: (productId: string, variantId: string) => number
  onToggle: () => void
  onAdvance: () => void
  onChangeQty: (productId: string, variantId: string, delta: number) => void
  onSelectVariant: (productId: string, variantId: string) => void
}

export default function AccordionStep({
  step,
  totalSteps,
  isOpen,
  selectedCount,
  selectedVariants,
  getQty,
  onToggle,
  onAdvance,
  onChangeQty,
  onSelectVariant,
}: Props) {
  const showCount = isOpen || selectedCount > 0

  return (
    <div className={isOpen ? 'mb-2 rounded-card bg-panel px-4' : 'relative after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-bottom after:scale-y-50 after:bg-ink'}>
      {/* "STEP X OF 4" label */}
      <div
        className={`eyebrow relative pb-2 pt-3 text-xs font-gilroy-medium font-normal [letter-spacing:0.07em] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-bottom after:scale-y-50 after:bg-ink ${
          isOpen ? '-mx-4 px-4' : 'pl-4'
        }`}
      >
        Step {step.stepNumber} of {totalSteps}
      </div>

      {/* Clickable header row */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`flex w-full items-center gap-2.5 pb-3.5 pt-3.5 text-left ${isOpen ? '' : 'px-4'}`}
      >
        <StepIcon name={step.icon} className="shrink-0 text-ink" />
        <span className="flex-1 text-[22px] text-ink">{step.title}</span>
        <span className="flex shrink-0 items-center gap-1.5 text-xs font-gilroy-medium text-purple">
          {showCount && <span>{selectedCount} selected</span>}
          {isOpen ? <ChevronUpIcon /> : <ChevronDownIcon />}
        </span>
      </button>

      {/* Expanded content */}
      {isOpen && (
        <div className="pb-4 pt-5">
          <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-2">
            {step.products.map((product: Product) => (
              <ProductCard
                key={product.id}
                product={product}
                selectedVariantId={selectedVariants[product.id] ?? product.initialSelectedVariant}
                getQty={getQty}
                onChangeQty={onChangeQty}
                onSelectVariant={onSelectVariant}
              />
            ))}
          </div>

          {step.nextLabel && (
            <div className="mt-3.5 flex justify-center">
              <button
                type="button"
                onClick={onAdvance}
                className="h-[39px] w-[266px] max-w-full rounded-btn border-[1.5px] border-purple text-[13px] font-semibold text-purple transition-colors hover:bg-purple hover:text-white"
              >
                Next: {step.nextLabel}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
