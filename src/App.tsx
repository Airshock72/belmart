import { Route, Routes } from 'react-router-dom'
import PublicLayout from 'src/layouts/PublicLayout.tsx'
import NotFoundPage from 'src/modules/notFound/views/IndexPage.tsx'
import { routes } from 'src/router/routes.ts'

/** No key per language: the page stays mounted when it changes, and so do the scroll position and the open shelf. */
const pageRoutes = routes.map(({ path, element: Page }) =>
  path === ''
    ? <Route key='index' index element={<Page />} />
    : <Route key={path} path={path} element={<Page />} />
)

/** Georgian lives at the root, English under /en. Both render the same module routes. */
const App = () => (
  <Routes>
    <Route element={<PublicLayout />}>
      <Route path='/'>{pageRoutes}</Route>
      <Route path='/en'>{pageRoutes}</Route>
      <Route path='*' element={<NotFoundPage />} />
    </Route>
  </Routes>
)

export default App
