/** For animations started by an event. Animations inside useGsap are switched off there. */
export const isReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches
