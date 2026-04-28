"use client";

import { useMemo, useState } from "react";
import { NAV_ITEMS } from "./enterprise-data";
import { useActiveSection } from "./use-active-section";
import {
  Header,
  HeroSection,
  StatsSection,
  ClientsSection,
  EdgeSection,
  CATSection,
  HowItWorksSection,
  FAQSection,
  TestimonialsSection,
  Footer,
} from "./sections";

export function EnterprisePage() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f6f8] text-slate-900">
      <Header
        activeSection={activeSection}
        menuOpen={menuOpen}
        onMenuToggle={setMenuOpen}
        onNavClick={handleNavClick}
      />

      <main>
        <HeroSection />
        <StatsSection />
        <ClientsSection />
        <EdgeSection />
        <CATSection />
        <HowItWorksSection />
        <FAQSection />
        <TestimonialsSection />
      </main>

      <Footer />
    </div>
  );
}
