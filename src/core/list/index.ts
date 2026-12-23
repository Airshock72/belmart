import { getProduct } from 'src/data/products.ts'

/** Product id -> quantity. */
export type ShoppingList = Readonly<Record<string, number>>

const STORAGE_KEY = 'belmart-list'
const EMPTY: ShoppingList = {}
const MAX_QUANTITY = 99
const listeners = new Set<() => void>()

/** Storage is outside our control: keep only known products with a sensible quantity. */
const read = (): ShoppingList => {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    if (typeof stored !== 'object' || stored === null) return EMPTY
    return Object.fromEntries(Object.entries(stored).filter(([id, quantity]) =>
      getProduct(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= MAX_QUANTITY))
  } catch {
    return EMPTY
  }
}

let list: ShoppingList | null = null

export const getList = (): ShoppingList => list ??= read()
export const getServerList = (): ShoppingList => EMPTY

export const setQuantity = (id: string, quantity: number): void => {
  const rest = Object.fromEntries(Object.entries(getList()).filter(([key]) => key !== id))
  const isKept = quantity > 0
  // An existing product keeps its place in the list.
  list = isKept && id in getList()
    ? { ...getList(), [id]: Math.min(quantity, MAX_QUANTITY) }
    : isKept ? { ...rest, [id]: Math.min(quantity, MAX_QUANTITY) } : rest
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    // Storage can be blocked. The list then lasts until the page is closed.
  }
  listeners.forEach(listener => listener())
}

export const subscribeToList = (listener: () => void): (() => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
