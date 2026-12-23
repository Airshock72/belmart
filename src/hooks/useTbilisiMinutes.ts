import { useSyncExternalStore } from 'react'

const TBILISI_OFFSET = 4 * 60

const subscribe = (listener: () => void) => {
  const timer = window.setInterval(listener, 30_000)
  return () => window.clearInterval(timer)
}

const getMinutes = () => {
  const now = new Date()
  return (now.getUTCHours() * 60 + now.getUTCMinutes() + TBILISI_OFFSET) % (24 * 60)
}

/** Minutes since midnight in Tbilisi, or null in the prerendered HTML, which has no current time. */
const useTbilisiMinutes = (): number | null => useSyncExternalStore<number | null>(subscribe, getMinutes, () => null)

export default useTbilisiMinutes
