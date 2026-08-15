import { useState, useEffect, useMemo } from 'react'

const DEFAULT_OPTIONS = {}

export function useScrollSpy(sectionIds, options = DEFAULT_OPTIONS) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')
  const sectionKey = useMemo(() => sectionIds.join(','), [sectionIds])

  useEffect(() => {
    const ids = sectionKey.split(',').filter(Boolean)
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-40% 0px -45% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
        ...options,
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionKey, options])

  return activeId
}
