import { BookOpen, ChevronRight, Heart, Plane } from 'lucide-react';
import { siteContent } from '@/data/content';
import { scrollToSection } from '@/hooks/useActiveSection';
import { Editable } from '@/components/ui/Editable';
import { Photo } from '@/components/ui/Photo';
import { Polaroid } from '@/components/ui/Polaroid';
import { Reveal } from '@/components/ui/Reveal';

export function Cover() {
  return (
    <section id="cover" className="flex-1 flex items-center justify-center px-gutter-md lg:px-gutter-xl py-gutter-xl lg:py-section overflow-hidden">
      {/* Mobile layout */}
      <div className="lg:hidden w-full flex flex-col items-center gap-gutter-xl">
        <Reveal className="w-full">
          <section className="w-full bg-surface-container rounded-sm border border-outline-variant shadow-xl p-gutter-sm">
            <div className="bg-surface-container-low rounded-xs border border-outline-variant px-gutter-md py-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <span className="font-label text-label-md uppercase text-primary">
                {siteContent.anniversaryLabel}
              </span>
              <h1 className="font-display text-display-lg-mobile text-on-surface text-balance">
                {siteContent.title}
              </h1>
              <Heart className="w-6 h-6 text-primary" strokeWidth={1.8} aria-hidden="true" />
              <p className="font-body italic text-body-md text-on-surface text-pretty">
                {siteContent.cover.subtitle}
              </p>
              <p className="font-label text-label-md uppercase text-on-surface-variant">
                {siteContent.dateRange}
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('timeline')}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-dashed border-outline-variant shadow-md"
              >
                <BookOpen className="w-5 h-5" aria-hidden="true" />
                <span className="font-body text-body-md font-semibold">{siteContent.cover.cta}</span>
                <ChevronRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>
          </section>
        </Reveal>

        <div className="w-full grid grid-cols-2 gap-gutter-md">
          <Polaroid
            src="/images/cover/polaroid-1.jpg"
            alt="Replaceable Polaroid 1"
            caption={siteContent.cover.polaroidLeft}
            editKey="cover.polaroidLeft"
            rotateClass="-rotate-2"
            imageClassName="w-full h-32"
            className="p-2.5 pb-gutter-md shadow-md"
            tapeClassName="w-12 h-4 absolute -top-2 left-1/2 -translate-x-1/2"
          />
          <Polaroid
            src="/images/cover/polaroid-2.jpg"
            alt="Replaceable Polaroid 2"
            caption={siteContent.cover.polaroidRightMobile}
            editKey="cover.polaroidRightMobile"
            rotateClass="rotate-2"
            imageClassName="w-full h-32"
            className="p-2.5 pb-gutter-md shadow-md"
            tapeClassName="w-12 h-4 absolute -top-2 left-1/2 -translate-x-1/2"
          />
        </div>
      </div>

      {/* Desktop layout */}
      <div className="hidden lg:grid max-w-6xl w-full grid-cols-12 gap-gutter-lg items-center relative">
        <div className="col-span-3 flex flex-col items-center gap-gutter-xl relative">
          <Reveal>
            <Polaroid
              src="/images/cover/polaroid-1.jpg"
              alt="Replaceable Polaroid placeholder of mountain sunrise"
              caption={siteContent.cover.polaroidLeft}
              editKey="cover.polaroidLeft"
              rotateClass="-rotate-6"
              className="w-60"
              tapeClassName="w-16 h-5 absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-2"
            />
          </Reveal>

          <Reveal delay={0.08} className="relative flex flex-col items-center float-slow">
            <Photo
              src="/images/cover/dried-flowers.jpg"
              alt="Pressed dried pink roses and baby's breath"
              className="w-40 h-40 rounded-full border-2 shadow-md"
              placeholderLabel="Dried flowers"
            />
            <div className="-mt-6 bg-surface-container px-gutter-md py-3 rounded-sm border border-outline shadow-md -rotate-3 max-w-[200px] text-center">
              <Editable
                editKey="cover.flowerTag"
                value={siteContent.cover.flowerTag}
                className="font-script text-script-md text-on-surface leading-tight"
              />
              <Heart className="w-4 h-4 mx-auto mt-1 text-primary fill-primary" aria-hidden="true" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="col-span-6 relative">
          <div className="bg-surface-container rounded-sm border border-outline-variant shadow-xl p-gutter-md sm:p-gutter-xl rotate-1">
            <div className="bg-surface-container-low rounded-xs border border-outline-variant shadow-inner px-gutter-md sm:px-gutter-xl py-12 -rotate-1 text-center flex flex-col items-center gap-gutter-md relative">
              <div className="flex items-center gap-gutter-sm text-on-surface-variant">
                <span className="w-10 h-px bg-outline" />
                <span className="font-label text-label-md uppercase text-primary">
                  {siteContent.anniversaryLabel}
                </span>
                <span className="w-10 h-px bg-outline" />
              </div>

              <h1 className="font-display text-display-lg text-on-surface text-balance">
                {siteContent.title}
              </h1>

              <div className="flex items-center justify-center gap-gutter-md w-full max-w-xs" aria-hidden="true">
                <span className="flex-1 h-px bg-outline" />
                <Heart className="w-6 h-6 text-primary" strokeWidth={1.8} />
                <span className="flex-1 h-px bg-outline" />
              </div>

              <p className="font-body italic text-body-lg text-on-surface text-pretty max-w-md">
                {siteContent.cover.subtitle}
              </p>

              <p className="font-label text-label-md uppercase text-on-surface-variant">
                {siteContent.dateRange}
              </p>

              <div className="pt-gutter-md">
                <button
                  type="button"
                  onClick={() => scrollToSection('timeline')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-primary text-on-primary border border-dashed border-outline-variant shadow-lg hover:opacity-95 active:scale-[0.99] transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-low"
                >
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                  <span className="font-body text-body-md tracking-wide">{siteContent.cover.cta}</span>
                  <ChevronRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>

              <div className="pt-gutter-sm flex items-center gap-gutter-xs text-on-surface-variant" aria-hidden="true">
                <span className="w-12 border-b border-dashed border-outline" />
                <Heart className="w-[18px] h-[18px] text-primary fill-primary" />
                <span className="w-12 border-b border-dashed border-outline" />
                <Plane className="w-[18px] h-[18px] text-on-surface-variant" />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="col-span-3 flex flex-col items-center gap-gutter-xl relative">
          <Reveal delay={0.1}>
            <div className="bg-surface-container px-gutter-lg py-gutter-md rounded-xs border border-outline-variant shadow-md rotate-3 relative max-w-[230px]">
              <div className="flex items-start justify-between gap-gutter-sm">
                <Editable
                  editKey="cover.postageNote"
                  value={siteContent.cover.postageNote}
                  multiline
                  className="font-script text-script-md text-on-surface leading-snug whitespace-pre-line"
                />
                <div className="w-11 h-14 bg-surface-container-low border-2 border-dashed border-outline flex flex-col items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-primary fill-primary" aria-hidden="true" />
                  <span className="font-label text-label-md text-on-surface-variant">
                    {siteContent.cover.postageStamp}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <Polaroid
              src="/images/cover/polaroid-2.jpg"
              alt="Replaceable Polaroid placeholder of golden hour sunset"
              caption={siteContent.cover.polaroidRightDesktop}
              editKey="cover.polaroidRightDesktop"
              rotateClass="rotate-6"
              className="w-60"
              tapeClassName="w-16 h-5 absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2"
            />
          </Reveal>

          <div
            className="self-end -mt-4 mr-4 w-14 h-14 rounded-full bg-primary text-on-primary shadow-md border-2 border-dashed border-outline-variant flex items-center justify-center float-slow"
            aria-hidden="true"
          >
            <Heart className="w-6 h-6 fill-current" />
          </div>
        </div>
      </div>
    </section>
  );
}
