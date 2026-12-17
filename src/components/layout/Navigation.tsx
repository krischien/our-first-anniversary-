import { useState } from 'react';
import { BookHeart, Menu, X } from 'lucide-react';
import { siteContent, type NavSectionId } from '@/data/content';
import { scrollToSection } from '@/hooks/useActiveSection';
import { useEditModeContext } from '@/context/EditModeContext';

interface NavigationProps {
  activeId: NavSectionId;
}

export function Navigation({ activeId }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { enabled, resetEdits, hasEdits } = useEditModeContext();

  const go = (id: NavSectionId) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="w-full border-b border-outline-variant bg-surface-container-low/95 sticky top-0 z-30">
      {enabled ? (
        <div className="bg-primary text-on-primary px-gutter-md py-1.5 flex items-center justify-between gap-gutter-sm text-body-sm">
          <span className="font-body">Edit mode — click text to customize. Changes save in this browser.</span>
          <button
            type="button"
            onClick={resetEdits}
            disabled={!hasEdits}
            className="underline disabled:opacity-50"
          >
            Reset edits
          </button>
        </div>
      ) : null}

      {/* Desktop */}
      <div className="hidden lg:block">
        <div className="max-w-6xl mx-auto px-gutter-xl py-3 flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => go('cover')}
            className="font-display text-headline-sm text-on-surface flex items-center gap-gutter-sm"
          >
            <BookHeart className="w-5 h-5 text-primary" aria-hidden="true" />
            <span>{siteContent.brand}</span>
          </button>
          <nav aria-label="Scrapbook chapters" className="flex flex-wrap items-center gap-gutter-xs">
            {siteContent.nav.map((item) => {
              const current = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={current ? 'page' : undefined}
                  onClick={() => go(item.id)}
                  className={`px-gutter-md py-1.5 rounded-full font-label text-label-md uppercase transition-colors duration-state-change ${
                    current
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile */}
      <div className="lg:hidden">
        <div className="px-gutter-md py-2.5 flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => go('cover')}
            className="font-display text-headline-sm text-on-surface flex items-center gap-gutter-xs"
          >
            <BookHeart className="w-5 h-5 text-primary" aria-hidden="true" />
            <span>{siteContent.brand}</span>
          </button>
          <button
            type="button"
            aria-label={menuOpen ? 'Close chapters menu' : 'Toggle chapters menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className="w-11 h-11 rounded-full bg-surface-container text-on-surface flex items-center justify-center"
          >
            {menuOpen ? <X className="w-[22px] h-[22px]" /> : <Menu className="w-[22px] h-[22px]" />}
          </button>
        </div>
        <nav
          id="mobile-nav"
          hidden={!menuOpen}
          aria-label="Scrapbook chapters"
          className="px-gutter-md pb-gutter-md flex flex-col gap-gutter-xs border-t border-outline-variant pt-gutter-sm"
        >
          {siteContent.nav.map((item) => {
            const current = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={current ? 'page' : undefined}
                onClick={() => go(item.id)}
                className={`px-gutter-md py-2 rounded-full font-label text-label-md uppercase text-left ${
                  current ? 'bg-primary text-on-primary' : 'text-on-surface-variant'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
