import { useMemo } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { RotateCcw } from 'lucide-react';
import { siteContent } from '@/data/content';
import { scrollToSection } from '@/hooks/useActiveSection';
import { Photo } from '@/components/ui/Photo';
import { Reveal } from '@/components/ui/Reveal';
import { WashiTape } from '@/components/ui/WashiTape';

export function FinalChapter() {
  const siteUrl = useMemo(() => {
    const fromEnv = import.meta.env.VITE_SITE_URL?.trim();
    if (fromEnv) return fromEnv;
    if (typeof window !== 'undefined') return window.location.origin;
    return 'https://example.com';
  }, []);

  return (
    <section
      id="forever"
      className="flex-1 max-w-5xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-gutter-xl lg:py-section flex items-center justify-center"
    >
      {/* Mobile */}
      <Reveal className="lg:hidden w-full">
        <section className="w-full bg-surface-container-low rounded-sm border border-outline-variant shadow-lg p-gutter-lg flex flex-col items-center text-center gap-gutter-md">
          <span className="font-label text-label-md uppercase text-primary">
            {siteContent.final.eyebrow}
          </span>
          <h2 className="font-display text-display-lg-mobile text-on-surface">
            {siteContent.final.heading}
          </h2>
          <svg
            className="w-8 h-8 text-primary heart-animate"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <blockquote className="font-body text-body-md text-on-surface leading-relaxed text-pretty">
            {siteContent.final.dedication.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </blockquote>
          <div className="w-full bg-surface-container p-2.5 rounded-xs border border-outline-variant shadow-sm">
            <Photo
              src="/images/final/keepsake.jpg"
              alt="Final romantic keepsake photograph"
              className="w-full h-52"
            />
          </div>
          <p className="font-label text-label-md uppercase text-primary">{siteContent.final.date}</p>
          <QrCard url={siteUrl} />
          <button
            type="button"
            onClick={() => scrollToSection('cover')}
            className="min-h-[44px] w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-surface-container text-on-surface border border-outline text-body-sm font-semibold"
          >
            <RotateCcw className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>{siteContent.final.returnCta}</span>
          </button>
        </section>
      </Reveal>

      {/* Desktop */}
      <Reveal className="hidden lg:block w-full">
        <section className="w-full bg-surface-container-low rounded-sm border border-outline-variant shadow-xl p-gutter-xl grid grid-cols-12 gap-gutter-xl items-center">
          <div className="col-span-5">
            <div className="bg-surface-container p-gutter-md pb-gutter-lg rounded-xs border border-outline-variant shadow-md -rotate-2 relative">
              <WashiTape className="w-16 h-5 absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-2" />
              <Photo
                src="/images/final/keepsake.jpg"
                alt="Final romantic keepsake photograph placeholder"
                className="w-full h-80 mb-gutter-sm"
              />
              <p className="font-script text-script-md text-on-surface text-center">
                {siteContent.final.photoCaption}
              </p>
            </div>
          </div>

          <div className="col-span-7 flex flex-col items-center text-center gap-gutter-lg px-gutter-lg">
            <span className="font-label text-label-md uppercase text-primary">
              {siteContent.final.eyebrow}
            </span>
            <h2 className="font-display text-display-lg text-on-surface">
              {siteContent.final.heading}
            </h2>
            <svg
              className="w-9 h-9 text-primary heart-animate"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <blockquote className="font-body text-body-lg text-on-surface leading-relaxed max-w-md text-pretty">
              {siteContent.final.dedication.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </blockquote>
            <div className="pt-gutter-sm border-t border-dashed border-outline-variant w-48">
              <p className="font-label text-label-md uppercase text-primary">{siteContent.final.date}</p>
            </div>
            <QrCard url={siteUrl} />
            <button
              type="button"
              onClick={() => scrollToSection('cover')}
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-surface-container text-on-surface border border-outline hover:bg-surface-container-high transition-colors duration-state-change"
            >
              <RotateCcw className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="font-body text-body-sm">{siteContent.final.returnCta}</span>
            </button>
          </div>
        </section>
      </Reveal>
    </section>
  );
}

function QrCard({ url }: { url: string }) {
  return (
    <div className="bg-surface-container-low border border-dashed border-outline rounded-xs p-gutter-md shadow-sm max-w-[200px] flex flex-col items-center gap-gutter-sm">
      <QRCodeSVG
        value={url}
        size={112}
        bgColor="#FAF3E6"
        fgColor="#503626"
        level="M"
        aria-label={`QR code linking to ${url}`}
      />
      <p className="font-label text-label-sm uppercase text-on-surface-variant text-center">
        {siteContent.final.qrLabel}
      </p>
    </div>
  );
}
