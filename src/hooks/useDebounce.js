import { useState, useEffect } from 'react'

// Custom hook: value tab update hoti hai jab user ne `delay` ms tak typing band ki ho
export default function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    // cleanup: agar value dobara change ho jaye to purana timer cancel kar do
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
