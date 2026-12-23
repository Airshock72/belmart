import type { RouteType } from 'src/core/types'

export const routesFromContext = (): Array<RouteType> => {
  const routeModules = import.meta.glob<{ default: Array<RouteType> }>('../modules/**/routes.ts', { eager: true })

  return Object.values(routeModules).flatMap((module) => module.default)
}
