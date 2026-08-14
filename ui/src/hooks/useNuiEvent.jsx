import { useEffect, useRef } from 'react'

/**
 * Listen for NUI messages posted by SendNUIMessage({ type, data }).
 * The callback is kept stable via a ref so callers never need to memoize it.
 */
export function useNuiEvent(eventType, callback) {
  const cbRef = useRef(callback)

  useEffect(() => {
    cbRef.current = callback
  })

  useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === eventType) {
        cbRef.current(e.data.data ?? {})
      }
    }
    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [eventType])
}
