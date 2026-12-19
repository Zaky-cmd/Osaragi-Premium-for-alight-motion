import { useReducedMotion } from 'framer-motion'

/**
 * Wrapper around Framer Motion's reduced-motion hook so components
 * can make consistent decisions about animation intensity.
 */
export function useReducedMotionPref() {
  const reduced = useReducedMotion()
  return Boolean(reduced)
}
