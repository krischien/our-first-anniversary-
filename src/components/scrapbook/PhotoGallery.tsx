import { useState } from 'react';
import { galleryItems } from '@/data/gallery';
import { siteContent } from '@/data/content';
import { Editable } from '@/components/ui/Editable';
import { Lightbox } from '@/components/ui/Lightbox';
import { Photo } from '@/components/ui/Photo';
import { Reveal } from '@/components/ui/Reveal';
import { WashiTape } from '@/components/ui/WashiTape';

export function PhotoGallery() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = galleryItems.find((item) => item.id === activeId) ?? null;
  const mobileItems = galleryItems.slice(0, 4);

  return (
    <section id="little-things" className="flex-1 max-w-6xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-gutter-xl lg:py-section">
      <Reveal className="text-center mb-gutter-xl lg:mb-14 flex flex-col items-center gap-gutter-xs lg:gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-primary lg:hidden">
          {siteContent.gallery.eyebrowMobile}
        </span>
        <span className="hidden lg:inline font-label text-label-md uppercase text-primary">
          {siteContent.gallery.eyebrow}
        </span>
        <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
          {siteContent.gallery.heading}
        </h2>
        <p className="hidden lg:block font-body text-body-md text-on-surface-variant max-w-prose">
          {siteContent.gallery.description}
        </p>
      </Reveal>

      {/* Mobile 2-col */}
      <div className="lg:hidden grid grid-cols-2 gap-gutter-md">
        {mobileItems.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.04}>
            <article
              role="button"
              tabIndex={0}
              onClick={(event) => {
                if ((event.target as HTMLElement).isContentEditable) return;
                setActiveId(item.id);
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setActiveId(item.id);
                }
              }}
              className={`bg-surface-container-low p-2.5 pb-gutter-md rounded-xs border border-outline-variant shadow-md cursor-pointer ${item.rotate} ${index % 2 === 1 ? 'mt-gutter-sm' : ''}`}
            >
              <Photo src={item.src} alt={item.alt} className="w-full h-36 mb-2" />
              <Editable
                editKey={`gallery.${item.id}.caption`}
                value={item.captionMobile ?? item.caption}
                className="font-script text-script-md text-on-surface text-center"
              />
            </article>
          </Reveal>
        ))}
      </div>

      {/* Desktop collage */}
      <div className="hidden lg:grid grid-cols-3 gap-gutter-xl items-center">
        {galleryItems.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.05}>
            <article
              role="button"
              tabIndex={0}
              onClick={(event) => {
                if ((event.target as HTMLElement).isContentEditable) return;
                setActiveId(item.id);
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setActiveId(item.id);
                }
              }}
              className={`polaroid-item bg-surface-container-low p-gutter-md pb-gutter-lg rounded-xs border border-outline-variant shadow-lg hover:rotate-0 hover:-translate-y-1 transition-transform duration-card-lift ease-card-lift cursor-pointer relative ${item.rotate} ${item.offsetClass ?? ''}`}
            >
              <WashiTape className="w-16 h-5 absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-2" />
              <Photo src={item.src} alt={item.alt} className={`w-full ${item.heightClass} mb-gutter-sm`} />
              <Editable
                editKey={`gallery.${item.id}.caption`}
                value={item.caption}
                className="font-script text-script-md text-on-surface text-center"
              />
            </article>
          </Reveal>
        ))}
      </div>

      <Lightbox
        open={Boolean(active)}
        src={active?.src}
        alt={active?.alt ?? 'Expanded Polaroid'}
        caption={active?.caption ?? ''}
        onClose={() => setActiveId(null)}
      />
    </section>
  );
}
