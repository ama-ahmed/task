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
            className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] py-[3px] pl-1 pr-2 text-[11px] font-medium transition-colors ${
              isActive
                ? 'border-purple bg-purple-tint text-purple'
                : 'border-card bg-white text-ink hover:border-purple/50'
            }`}
          >
            <span
              className="h-3 w-3 shrink-0 rounded-full border"
              style={{ background: variant.color, borderColor: variant.borderColor ?? variant.color }}
            />
            {variant.label}
          </button>
        )
      })}
    </div>
  )
}
