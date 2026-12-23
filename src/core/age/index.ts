/** The visitor's "I am 18 or older" answer. It lasts until the tab is closed. */
const STORAGE_KEY = 'belmart-adult'
const listeners = new Set<() => void>()

const read = (): boolean => {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === 'yes'
  } catch {
    return false
  }
}

let isAdult: boolean | null = null

export const getIsAdult = (): boolean => isAdult ??= read()

export const confirmAdult = (): void => {
  isAdult = true
  try {
    sessionStorage.setItem(STORAGE_KEY, 'yes')
  } catch {
    // Storage can be blocked. The answer then lasts until the page is closed.
  }
  listeners.forEach(listener => listener())
}

export const subscribeToAge = (listener: () => void): (() => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
