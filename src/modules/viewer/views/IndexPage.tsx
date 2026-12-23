import { useSyncExternalStore } from 'react'
import { getViewed, subscribeToViewed } from 'src/core/viewer'
import ProductViewer from 'src/modules/viewer/views/ProductViewer.tsx'

const AppViewer = () => {
  const viewed = useSyncExternalStore(subscribeToViewed, getViewed, () => null)
  return viewed && <ProductViewer viewed={viewed} />
}

export default AppViewer
