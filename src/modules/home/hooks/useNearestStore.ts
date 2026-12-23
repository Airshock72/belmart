import { useState } from 'react'
import { getDistance } from 'src/core/helpers'
import { type Store, stores } from 'src/data/stores.ts'

export type NearestState =
  | { status: 'idle' | 'locating' | 'denied' }
  | { status: 'found', store: Store, distance: number }

/** Asks for the location only when the visitor presses the button. The position never leaves the browser. */
const useNearestStore = (onFound: (id: string) => void) => {
  const [state, setState] = useState<NearestState>({ status: 'idle' })

  const locate = () => {
    if (!('geolocation' in navigator)) {
      setState({ status: 'denied' })
      return
    }
    setState({ status: 'locating' })
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const [nearest] = stores
          .map(store => ({ store, distance: getDistance(coords, store) }))
          .sort((a, b) => a.distance - b.distance)
        setState({ status: 'found', ...nearest })
        onFound(nearest.store.id)
      },
      () => setState({ status: 'denied' }),
      { timeout: 10_000, maximumAge: 300_000 }
    )
  }

  return { state, locate }
}

export default useNearestStore
