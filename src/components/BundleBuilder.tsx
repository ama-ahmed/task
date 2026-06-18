import type { Step } from '../types'
import AccordionStep from './AccordionStep'

interface Props {
  steps: Step[]
  openStep: number | null
  selectedCounts: Record<string, number>
  selectedVariants: Record<string, string>
  getQty: (productId: string, variantId: string) => number
  onToggleStep: (stepNumber: number) => void
  onAdvanceStep: (stepNumber: number) => void
  onChangeQty: (productId: string, variantId: string, delta: number) => void
  onSelectVariant: (productId: string, variantId: string) => void
}

export default function BundleBuilder({
  steps,
  openStep,
  selectedCounts,
  selectedVariants,
  getQty,
  onToggleStep,
  onAdvanceStep,
  onChangeQty,
  onSelectVariant,
}: Props) {
  return (
    <div className="flex flex-col">
      {steps.map((step) => (
        <AccordionStep
          key={step.id}
          step={step}
          totalSteps={steps.length}
          isOpen={openStep === step.stepNumber}
          selectedCount={selectedCounts[step.id] ?? 0}
          selectedVariants={selectedVariants}
          getQty={getQty}
          onToggle={() => onToggleStep(step.stepNumber)}
          onAdvance={() => onAdvanceStep(step.stepNumber)}
          onChangeQty={onChangeQty}
          onSelectVariant={onSelectVariant}
        />
      ))}
    </div>
  )
}
