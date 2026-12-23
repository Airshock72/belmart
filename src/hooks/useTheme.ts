import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import { getTheme, setTheme, subscribeToTheme, type Theme } from 'src/core/theme'

interface UseTheme {
  theme: Theme
  /** The new theme opens as a circle from the given point, where the browser supports it. */
  toggleTheme: (x: number, y: number) => void
}

const useTheme = (): UseTheme => {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, (): Theme => 'light')

  const toggleTheme = (x: number, y: number) => {
    const next: Theme = getTheme() === 'dark' ? 'light' : 'dark'
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Older browsers do not have view transitions, whatever the DOM types say.
    if (isReduced || !('startViewTransition' in document)) {
      setTheme(next)
      return
    }

    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const transition = document.startViewTransition(() => flushSync(() => setTheme(next)))
    transition.ready
      .then(() => document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
      ))
      // Rejects when the browser skips the transition, for example in a hidden tab. The theme has changed anyway.
      .catch(() => undefined)
  }

  return { theme, toggleTheme }
}

export default useTheme
