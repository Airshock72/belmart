import { useSyncExternalStore } from 'react'
import { getList, getServerList, type ShoppingList, subscribeToList } from 'src/core/list'

const useShoppingList = (): ShoppingList => useSyncExternalStore(subscribeToList, getList, getServerList)

export default useShoppingList
