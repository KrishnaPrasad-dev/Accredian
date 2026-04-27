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
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0.2, 0.45, 0.7],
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
