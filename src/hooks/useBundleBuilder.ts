import { useCallback, useMemo, useState } from 'react'
import productsData from '../data/products.json'
import { round2 } from '../lib/format'
import type {
  PersistedState,
  ProductsData,
  QuantityMap,
  ReviewGroup,
  ReviewLine,
  SelectedVariantMap,
  Step,
} from '../types'

const data = productsData as ProductsData
const STORAGE_KEY = 'wyze-bundle-config'

/** Number of months used for the "as low as $X/mo" financing estimate. */
const FINANCING_MONTHS = 12

/** Category subheadings in the review panel, keyed by step id. */
const CATEGORY_LABELS: Record<string, string> = {
  cameras: 'CAMERAS',
  plans: 'PLAN',
  sensors: 'SENSORS',
  accessories: 'ACCESSORIES',
}

/** Build the default quantity/variant maps straight from the seed data. */
function buildDefaults(): PersistedState {
  const quantities: QuantityMap = {}
  const selectedVariants: SelectedVariantMap = {}

  for (const step of data.steps) {
    for (const product of step.products) {
      quantities[product.id] = { ...product.initialQuantities }
      selectedVariants[product.id] = product.initialSelectedVariant
    }
  }

  return { quantities, selectedVariants }
}

/**
 * Restore saved state from localStorage, MERGED over the current defaults.
 * Merging (rather than replacing) means a product added to products.json after
 * a save still gets seeded correctly instead of being left undefined.
 */
function loadInitialState(): PersistedState {
  const defaults = buildDefaults()

  let saved: Partial<PersistedState> | null = null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) saved = JSON.parse(raw)
  } catch {
    saved = null
  }
  if (!saved) return defaults

  const quantities: QuantityMap = {}
  const selectedVariants: SelectedVariantMap = {}

  for (const step of data.steps) {
    for (const product of step.products) {
      // Keep only variant keys that still exist in the data, overlaying saved counts.
      quantities[product.id] = { ...product.initialQuantities }
      const savedQ = saved.quantities?.[product.id]
      if (savedQ) {
        for (const variantId of Object.keys(quantities[product.id])) {
          if (typeof savedQ[variantId] === 'number') {
            quantities[product.id][variantId] = Math.max(0, savedQ[variantId])
          }
        }
      }

      const savedVariant = saved.selectedVariants?.[product.id]
      selectedVariants[product.id] =
        savedVariant && savedVariant in quantities[product.id]
          ? savedVariant
          : product.initialSelectedVariant
    }
  }

  return { quantities, selectedVariants }
}

export function useBundleBuilder() {
  const initial = useMemo(loadInitialState, [])

  const [quantities, setQuantities] = useState<QuantityMap>(initial.quantities)
  const [selectedVariants, setSelectedVariants] = useState<SelectedVariantMap>(
    initial.selectedVariants,
  )
  const [openStep, setOpenStep] = useState<number | null>(1)

  // ── quantity helpers ──────────────────────────────────────────────────────

  const getQty = useCallback(
    (productId: string, variantId: string) => quantities[productId]?.[variantId] ?? 0,
    [quantities],
  )

  const changeQty = useCallback((productId: string, variantId: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[productId]?.[variantId] ?? 0
      const next = Math.max(0, current + delta)
      return { ...prev, [productId]: { ...prev[productId], [variantId]: next } }
    })
  }, [])

  const selectVariant = useCallback((productId: string, variantId: string) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variantId }))
  }, [])

  // ── accordion ─────────────────────────────────────────────────────────────

  const toggleStep = useCallback((stepNumber: number) => {
    setOpenStep((prev) => (prev === stepNumber ? null : stepNumber))
  }, [])

  const advanceStep = useCallback((currentStepNumber: number) => {
    const next = currentStepNumber + 1
    if (next <= data.steps.length) setOpenStep(next)
  }, [])

  // ── persistence ───────────────────────────────────────────────────────────

  const save = useCallback((): boolean => {
    try {
      const payload: PersistedState = { quantities, selectedVariants }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
      return true
    } catch {
      return false
    }
  }, [quantities, selectedVariants])

  // ── derived: review groups ────────────────────────────────────────────────

  const reviewGroups = useMemo<ReviewGroup[]>(() => {
    const groups: ReviewGroup[] = []

    for (const step of data.steps) {
      const items: ReviewLine[] = []

      for (const product of step.products) {
        const productQtys = quantities[product.id] ?? {}

        if (product.variants) {
          // Only show a colour suffix when 2+ variants of this product are
          // active — a single active colour reads as just the product name
          // (matches the Figma initial state, e.g. "Wyze Cam v4").
          const activeVariants = product.variants.filter((v) => (productQtys[v.id] ?? 0) > 0)
          const showVariantName = activeVariants.length > 1

          for (const variant of activeVariants) {
            items.push({
              key: `${product.id}-${variant.id}`,
              productId: product.id,
              variantId: variant.id,
              name: showVariantName ? `${product.name} – ${variant.label}` : product.name,
              image: product.image,
              qty: productQtys[variant.id] ?? 0,
              price: product.price,
              comparePrice: product.comparePrice,
              isMonthly: product.isMonthly ?? false,
              isRequired: product.isRequired ?? false,
            })
          }
        } else {
          const qty = productQtys.default ?? 0
          if (qty > 0) {
            items.push({
              key: product.id,
              productId: product.id,
              variantId: 'default',
              name: product.name,
              image: product.image,
              qty,
              price: product.price,
              comparePrice: product.comparePrice,
              isMonthly: product.isMonthly ?? false,
              isRequired: product.isRequired ?? false,
            })
          }
        }
      }

      if (items.length > 0) {
        groups.push({
          stepId: step.id,
          label: CATEGORY_LABELS[step.id] ?? step.id.toUpperCase(),
          items,
        })
      }
    }

    // The plan is always shown last in the review list, regardless of step order.
    const planIndex = groups.findIndex((group) => group.stepId === 'plans')
    if (planIndex !== -1 && planIndex !== groups.length - 1) {
      const [planGroup] = groups.splice(planIndex, 1)
      groups.push(planGroup)
    }

    return groups
  }, [quantities])

  // ── totals ────────────────────────────────────────────────────────────────

  const totals = useMemo(() => {
    let subtotal = 0
    let compareTotal = 0

    for (const group of reviewGroups) {
      for (const item of group.items) {
        subtotal += item.price * item.qty
        compareTotal += (item.comparePrice ?? item.price) * item.qty
      }
    }

    subtotal = round2(subtotal)
    compareTotal = round2(compareTotal)
    const savings = round2(compareTotal - subtotal)
    const financeMonthly = subtotal > 0 ? round2(subtotal / FINANCING_MONTHS) : 0

    return { subtotal, compareTotal, savings, financeMonthly }
  }, [reviewGroups])

  // ── "N selected" per step (distinct products with qty > 0) ─────────────────

  const selectedCounts = useMemo<Record<string, number>>(() => {
    const counts: Record<string, number> = {}
    for (const step of data.steps) {
      let count = 0
      for (const product of step.products) {
        const productQtys = quantities[product.id] ?? {}
        const anySelected = Object.values(productQtys).some((q) => q > 0)
        if (anySelected) count++
      }
      counts[step.id] = count
    }
    return counts
  }, [quantities])

  return {
    steps: data.steps as Step[],
    quantities,
    selectedVariants,
    openStep,
    reviewGroups,
    totals,
    selectedCounts,
    getQty,
    changeQty,
    selectVariant,
    toggleStep,
    advanceStep,
    save,
  }
}
