/**
 * Domain types for the bundle builder. The whole UI renders from data shaped
 * like this (see src/data/products.json), so adding a product never requires
 * touching component markup.
 */

/** A single product is sold in one or more colour variants. */
export interface Variant {
  /** stable id, unique within the product (e.g. "white") */
  id: string
  /** display label shown on the chip (e.g. "White") */
  label: string
  /** swatch fill colour */
  color: string
  /** optional swatch border, for light swatches that need an outline */
  borderColor?: string
  /** optional photo swatch; when set, the chip shows this image instead of the flat colour */
  image?: string
}

export interface Product {
  id: string
  name: string
  description: string
  /** optional discount/marketing badge, e.g. "Save 22%" or "FREE" */
  badge: string | null
  /** struck-through compare-at unit price, or null when there's no discount */
  comparePrice: number | null
  /** active unit price (0 means the item renders as "FREE") */
  price: number
  image: string
  /** colour options; null for single-SKU products (e.g. the doorbell) */
  variants: Variant[] | null
  /** appends "/mo" in the UI (plans) */
  isMonthly?: boolean
  /** informational flag for required items (e.g. the Sense Hub) */
  isRequired?: boolean
  /**
   * Seed quantities keyed by variant id. Single-SKU products use the key
   * "default". This is what makes the app load looking exactly like the design.
   */
  initialQuantities: Record<string, number>
  /** which chip is active on first render */
  initialSelectedVariant: string
}

export interface Step {
  id: string
  stepNumber: number
  title: string
  icon: IconName
  /** label for the "Next: …" button; null on the final step */
  nextLabel: string | null
  products: Product[]
}

export interface ProductsData {
  steps: Step[]
}

export type IconName = 'camera' | 'shield' | 'sensor' | 'grid'

/** quantities[productId][variantId] = count — the single source of truth */
export type QuantityMap = Record<string, Record<string, number>>

/** selectedVariants[productId] = variantId — which chip is active on the card */
export type SelectedVariantMap = Record<string, string>

/** Shape persisted to localStorage by "Save my system for later". */
export interface PersistedState {
  quantities: QuantityMap
  selectedVariants: SelectedVariantMap
}

/** A derived row in the review panel (one per product×variant with qty > 0). */
export interface ReviewLine {
  key: string
  productId: string
  variantId: string
  name: string
  image: string
  qty: number
  price: number
  comparePrice: number | null
  isMonthly: boolean
  isRequired: boolean
}

/** Review lines grouped under a category subheading. */
export interface ReviewGroup {
  stepId: string
  label: string
  items: ReviewLine[]
}
