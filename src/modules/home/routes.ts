import type { RouteType } from 'src/core/types'
import IndexPage from 'src/modules/home/views/IndexPage.tsx'

export default [
  {
    path: '',
    element: IndexPage
  }
] satisfies Array<RouteType>
