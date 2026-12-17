import { ArrowUp } from 'lucide-react';
import { siteContent } from '@/data/content';
import { useEditModeContext } from '@/context/EditModeContext';

interface FooterProps {
  desktopHint?: string;
  mobileHint?: string;
}

export function Footer({
  desktopHint = siteContent.footerDesktop,
  mobileHint = siteContent.footerMobile,
}: FooterProps) {
  const { enabled } = useEditModeContext();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const desktopText = enabled ? `${desktopHint.split('•')[0].trim()} • Click any text to edit` : desktopHint;
  const mobileText = enabled ? 'Tap text to edit' : mobileHint;

  return (
    <footer className="w-full border-t border-outline-variant bg-surface-container-low/90 py-3 px-gutter-md lg:px-gutter-xl">
      <div className="max-w-6xl mx-auto flex items-center justify-between text-on-surface-variant">
        <span className="font-body text-body-sm hidden lg:inline">{desktopText}</span>
        <span className="font-body text-body-sm lg:hidden">{mobileText}</span>
        <button
          type="button"
          onClick={scrollTop}
          className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-on-surface-variant hover:text-primary transition-colors duration-state-change"
        >
          <span>Top</span>
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
