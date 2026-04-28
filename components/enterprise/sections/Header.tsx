"use client";

import { NAV_ITEMS } from "../enterprise-data";

interface HeaderProps {
  activeSection: string;
  menuOpen: boolean;
  onMenuToggle: (open: boolean) => void;
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => void;
}

export function Header({ activeSection, menuOpen, onMenuToggle, onNavClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/98 backdrop-blur">
      <div className="mx-auto flex h-24 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="leading-none" onClick={() => onMenuToggle(false)}>
          <p className="text-3xl font-black tracking-tighter text-[#2a72da]">accredian</p>
          <p className="mt-0.5 text-xs uppercase tracking-[0.24em] text-slate-400">credentials that matter</p>
        </a>

        <button
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold lg:hidden"
          onClick={() => onMenuToggle(!menuOpen)}
          aria-label="Open navigation"
        >
          Menu
        </button>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => onNavClick(e, item.id)}
              aria-current={activeSection === item.id ? "page" : undefined}
              className={`border-b-2 pb-2 text-sm font-semibold transition ${
                activeSection === item.id
                  ? "border-[#2a72da] text-[#2a72da]"
                  : "border-transparent text-slate-700 hover:text-slate-950"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {menuOpen ? (
        <div className="border-t border-slate-200 bg-white p-4 lg:hidden">
          <nav className="grid gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => onNavClick(e, item.id)}
                className={`rounded-md px-2 py-2 text-sm font-semibold ${
                  activeSection === item.id ? "bg-blue-50 text-[#2a72da]" : "text-slate-700"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
