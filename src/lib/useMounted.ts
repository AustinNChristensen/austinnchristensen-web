'use client'

import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/**
 * True on the client after hydration, false during server rendering.
 * Replaces the useState + useEffect(() => setMounted(true)) pattern, which
 * the React 19 hooks lint rules flag as a cascading render.
 */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
