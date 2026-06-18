type Size = 'card' | 'review'

interface Props {
  value: number
  onDecrement: () => void
  onIncrement: () => void
  size?: Size
  label?: string
}

const SIZES: Record<Size, { box: string; btn: string; value: string }> = {
  card: { box: 'h-[30px]', btn: 'w-[26px] text-[16px]', value: 'min-w-[22px] text-[13px]' },
  review: { box: 'h-[26px]', btn: 'w-[22px] text-[14px]', value: 'min-w-[18px] text-[12px]' },
}

export default function QuantityStepper({
  value,
  onDecrement,
  onIncrement,
  size = 'card',
  label = 'quantity',
}: Props) {
  const s = SIZES[size]
  const disabled = value <= 0

  return (
    <div
      className={`inline-flex items-center overflow-hidden rounded-md border-[1.5px] border-card bg-white ${s.box}`}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={disabled}
        aria-label={`Decrease ${label}`}
        className={`flex h-full items-center justify-center font-medium text-ink transition-colors hover:bg-panel disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent ${s.btn}`}
      >
        &minus;
      </button>
      <span className={`text-center font-semibold tabular-nums text-ink ${s.value}`}>{value}</span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label={`Increase ${label}`}
        className={`flex h-full items-center justify-center font-medium text-ink transition-colors hover:bg-panel ${s.btn}`}
      >
        +
      </button>
    </div>
  )
}
