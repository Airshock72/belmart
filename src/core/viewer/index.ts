export interface ViewedProduct {
  id: string
  /** Where the pressed picture was, so the large one can grow out of it. */
  from: DOMRect | null
}

let viewed: ViewedProduct | null = null
const listeners = new Set<() => void>()

export const getViewed = (): ViewedProduct | null => viewed

export const setViewed = (next: ViewedProduct | null): void => {
  viewed = next
  listeners.forEach(listener => listener())
}

export const subscribeToViewed = (listener: () => void): (() => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
