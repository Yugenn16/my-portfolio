import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in view using IntersectionObserver.
 * @param {string[]} ids - section ids (without the leading '#')
 * @param {number} headerOffset - height of the fixed navbar used to offset the observation band
 * @returns {string} the id of the active section
 */
export function useScrollSpy(ids, headerOffset = 80) {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const observers = []
    ids.forEach((id) => {
      const element = document.getElementById(id)
      if (!element) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id)
          })
        },
        {
          rootMargin: `-${headerOffset}px 0px -65% 0px`,
          threshold: 0,
        },
      )

      observer.observe(element)
      observers.push(observer)
    })

    return () => observers.forEach((observer) => observer.disconnect())
  }, [ids, headerOffset])

  return activeId
}
