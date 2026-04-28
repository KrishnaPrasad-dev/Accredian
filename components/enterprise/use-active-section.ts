"use client";

import { useEffect, useMemo, useState } from "react";

export function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "home");

  const stableIds = useMemo(() => sectionIds, [sectionIds]);

  useEffect(() => {
    if (!stableIds.length) {
      return;
    }

    const observedElements: Element[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        // Find sections that are intersecting (visible in viewport)
        const visibleSections = entries.filter((entry) => entry.isIntersecting);

        if (visibleSections.length === 0) return;

        // Sort by which section is highest in the viewport
        const topmost = visibleSections.reduce((prev, current) => {
          const prevRect = prev.target.getBoundingClientRect();
          const currRect = current.target.getBoundingClientRect();
          // Choose the section closest to top of viewport
          return Math.abs(currRect.top) < Math.abs(prevRect.top) ? current : prev;
        });

        setActiveSection(topmost.target.id);
      },
      {
        root: null,
        rootMargin: "-10% 0px -66% 0px",
        threshold: 0,
      },
    );

    for (const id of stableIds) {
      const element = document.getElementById(id);
      if (!element) continue;
      observedElements.push(element);
      observer.observe(element);
    }

    return () => {
      for (const element of observedElements) {
        observer.unobserve(element);
      }
      observer.disconnect();
    };
  }, [stableIds]);

  return activeSection;
}
