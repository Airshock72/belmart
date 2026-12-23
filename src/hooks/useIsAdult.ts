import { useSyncExternalStore } from 'react'
import { getIsAdult, subscribeToAge } from 'src/core/age'

const useIsAdult = (): boolean => useSyncExternalStore(subscribeToAge, getIsAdult, () => false)

export default useIsAdult
