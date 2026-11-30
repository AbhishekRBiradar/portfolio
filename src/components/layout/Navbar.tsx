import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS, SITE_META } from '../../data/portfolio';
import { useActiveSection, type SectionId } from '../../hooks/useActiveSection';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const [activeSection, setActiveSection] = useActiveSection(isHome);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSectionLink = (sectionId: SectionId) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${sectionId}`);
      return;
    }

    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#242424] bg-[#0D0D0D]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left Identity Block */}
        <button
          type="button"
          onClick={() => handleSectionLink('hero')}
          className="group flex items-center gap-4 text-left focus-visible:outline-none"
          aria-label="AB. — Go to homepage top"
        >
          <span className="font-display text-2xl font-bold tracking-tight text-[#F2F2ED]">
            {SITE_META.brand}
            <span className="text-[#FFFE00]">{SITE_META.brandDot}</span>
          </span>
          <span className="hidden h-4 w-px bg-[#242424] sm:inline-block" aria-hidden="true" />
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-[#A0A09A] transition-colors group-hover:text-[#F2F2ED] sm:inline-block">
            {SITE_META.roleLabel}
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isWorkRoute = location.pathname.startsWith('/work/') && item.id === 'work';
            const isActive = isWorkRoute || (isHome && activeSection === item.id);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionLink(item.id as SectionId)}
                className={`relative py-1.5 font-sans text-sm tracking-tight transition-colors duration-200 ${
                  isActive ? 'text-[#F2F2ED]' : 'text-[#A0A09A] hover:text-[#F2F2ED]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-[#FFFE00] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => handleSectionLink('contact')}
            className={`group inline-flex items-center gap-2 border px-4 py-1.5 font-sans text-sm transition-colors duration-200 ${
              isHome && activeSection === 'contact'
                ? 'border-[#FFFE00] text-[#FFFE00]'
                : 'border-[#2E2E2E] bg-[#101010] text-[#F2F2ED] hover:border-[#FFFE00] hover:text-[#FFFE00]'
            }`}
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#242424] bg-[#101010] text-[#F2F2ED] transition-colors hover:border-[#2E2E2E] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-y border-[#242424] bg-[#0D0D0D]/95 px-5 py-6 shadow-2xl backdrop-blur-md md:hidden"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#242424] pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#707070]">
            <span>{SITE_META.roleLabel}</span>
            <span>{SITE_META.location}</span>
          </div>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item, idx) => {
              const isWorkRoute = location.pathname.startsWith('/work/') && item.id === 'work';
              const isActive = isWorkRoute || (isHome && activeSection === item.id);

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSectionLink(item.id as SectionId)}
                    className={`flex w-full items-center justify-between py-3 text-left font-display text-lg uppercase tracking-tight transition-colors ${
                      isActive ? 'text-[#FFFE00]' : 'text-[#F2F2ED]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#707070]">0{idx + 1}</span>
                  </button>
                </li>
              );
            })}
            <li className="pt-3">
              <button
                type="button"
                onClick={() => handleSectionLink('contact')}
                className="flex w-full items-center justify-between border border-[#2E2E2E] bg-[#161616] px-4 py-3 font-sans text-sm text-[#F2F2ED] transition-colors hover:border-[#FFFE00] hover:text-[#FFFE00]"
              >
                <span>Contact</span>
                <ArrowUpRight className="h-4 w-4 text-[#FFFE00]" />
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
