import type { Variant } from '../types'

interface Props {
  variants: Variant[]
  activeVariantId: string
  onSelect: (variantId: string) => void
}

export default function VariantSelector({ variants, activeVariantId, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {variants.map((variant) => {
        const isActive = variant.id === activeVariantId
        return (
          <button
            key={variant.id}
            type="button"
            onClick={() => onSelect(variant.id)}
            aria-pressed={isActive}
            title={variant.label}
            className={`inline-flex items-center rounded-chip py-[1px] px-1 text-[10px] font-gilroy-medium transition-shadow ${
              isActive
                ? 'shadow-chip-active bg-teal-tint text-ink'
                : 'shadow-chip bg-white text-ink hover:shadow-chip-hover'
            }`}
          >
            {variant.image ? (
              <img
                src={variant.image}
                alt=""
                className="h-6 w-6 shrink-0 rounded-full object-cover"
              />
            ) : (
              <span
                className="h-3 w-3 shrink-0 rounded-full border"
                style={{ background: variant.color, borderColor: variant.borderColor ?? variant.color }}
              />
            )}
            {variant.label}
          </button>
        )
      })}
    </div>
  )
}
