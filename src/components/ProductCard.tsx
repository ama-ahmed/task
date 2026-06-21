import { money } from '../lib/format'
import type { Product } from '../types'
import QuantityStepper from './QuantityStepper'
import VariantSelector from './VariantSelector'

interface Props {
  product: Product
  selectedVariantId: string
  getQty: (productId: string, variantId: string) => number
  onChangeQty: (productId: string, variantId: string, delta: number) => void
  onSelectVariant: (productId: string, variantId: string) => void
}

export default function ProductCard({
  product,
  selectedVariantId,
  getQty,
  onChangeQty,
  onSelectVariant,
}: Props) {
  const hasVariants = !!product.variants && product.variants.length > 0
  const activeVariantId = hasVariants ? selectedVariantId : 'default'
  const currentQty = getQty(product.id, activeVariantId)

  // A card is "selected" if ANY of its variants has qty > 0.
  const totalQty = hasVariants
    ? product.variants!.reduce((sum, v) => sum + getQty(product.id, v.id), 0)
    : getQty(product.id, 'default')
  const isSelected = totalQty > 0

  const isFree = product.price === 0

  const togglePlan = () => {
    onChangeQty(product.id, activeVariantId, currentQty > 0 ? -currentQty : 1)
  }

  return (
    <div
      onClick={product.isMonthly ? togglePlan : undefined}
      onKeyDown={
        product.isMonthly
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                togglePlan()
              }
            }
          : undefined
      }
      role={product.isMonthly ? 'button' : undefined}
      tabIndex={product.isMonthly ? 0 : undefined}
      aria-pressed={product.isMonthly ? isSelected : undefined}
      className={`relative flex flex-col xl:flex-row gap-3 rounded-card bg-white p-3.5 transition-shadow ${
        product.isMonthly ? 'cursor-pointer' : ''
      } ${isSelected ? 'shadow-[0_0_0_2px] shadow-purple/70' : ''}`}
    >
      {/* Discount / marketing badge */}
      {product.badge && (
        <span className="absolute left-3 top-3 rounded-full bg-purple px-1.5 py-0.5 text-xs text-white">
          {product.badge}
        </span>
      )}

      {/* Image (left) */}
      <div className="shrink-0 max-h-[135px] max-w-[100px] flex items-center justify-center self-center">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="max-h-full max-w-full rounded-md object-contain"
        />
      </div>

      {/* Content (right) */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h3 className="text-base text-ink">
          {product.name}
          {product.isRequired && ' (Required)'}
        </h3>

        <p className="text-sm !leading-tight font-gilroy-medium text-ink/75">
          {product.description}{' '}
          <a
            href="#learn-more"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
            className="text-link text-xs underline"
          >
            Learn More
          </a>
        </p>

        {hasVariants && (
          <div className="mt-0.5">
            <VariantSelector
              variants={product.variants!}
              activeVariantId={activeVariantId}
              onSelect={(variantId) => onSelectVariant(product.id, variantId)}
            />
          </div>
        )}

        {/* Footer: stepper + pricing */}
        <div className={`flex items-center gap-2 pt-1.5 ${product.isMonthly ? 'justify-end' : 'justify-between'}`}>
          {!product.isMonthly && (
            <QuantityStepper
              value={currentQty}
              onDecrement={() => onChangeQty(product.id, activeVariantId, -1)}
              onIncrement={() => onChangeQty(product.id, activeVariantId, +1)}
              size="card"
              label={`${product.name} quantity`}
              locked={product.isRequired}
            />
          )}

          <div className="flex flex-col items-baseline gap-0.5 whitespace-nowrap font-gilroy-regular text-base">
            {product.comparePrice != null && (
              <span className="text-red line-through">{money(product.comparePrice)}</span>
            )}
            {isFree ? (
              <span className="text-purple">FREE</span>
            ) : (
              <span className="text-muted">
                {money(product.price)}
                {product.isMonthly && <span className="text-[11px] font-normal">/mo</span>}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
