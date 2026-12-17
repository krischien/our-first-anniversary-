import { useEffect, useId, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { getAdjacentMemoryIds, getMemoryById } from '@/data/memories';
import { formatLongDate } from '@/utils/dates';
import { Editable } from '@/components/ui/Editable';
import { Photo } from '@/components/ui/Photo';
import { WashiTape } from '@/components/ui/WashiTape';

interface MemoryDetailProps {
  memoryId: string | null;
  onClose: () => void;
  onOpen: (id: string) => void;
}

export function MemoryDetail({ memoryId, onClose, onOpen }: MemoryDetailProps) {
  const memory = memoryId ? getMemoryById(memoryId) : undefined;
  const open = Boolean(memory);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const adjacent = memoryId ? getAdjacentMemoryIds(memoryId) : {};

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = original;
      previous?.focus();
    };
  }, [open, onClose, memoryId]);

  return (
    <AnimatePresence>
      {open && memory ? (
        <motion.div
          className="fixed inset-0 z-50 bg-on-surface/70 flex items-stretch lg:items-center justify-center p-0 lg:p-gutter-xl overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="w-full max-w-6xl bg-surface paper-grain min-h-full lg:min-h-0 lg:rounded-sm lg:border lg:border-outline-variant lg:shadow-2xl flex flex-col"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          >
            <div className="w-full border-b border-outline-variant bg-surface-container-low/95 shrink-0 z-10">
              <div className="px-gutter-md lg:px-gutter-xl py-3 flex items-center justify-between gap-gutter-sm">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-primary"
                >
                  <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span className="lg:hidden">Timeline</span>
                  <span className="hidden lg:inline">Back to Timeline</span>
                </button>
                <span className="font-label text-label-md uppercase text-on-surface-variant lg:hidden">
                  Memory Page
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  aria-label="Close memory"
                  onClick={onClose}
                  className="hidden lg:inline-flex w-10 h-10 rounded-full bg-surface-container text-on-surface items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 px-gutter-md lg:px-gutter-xl py-gutter-lg lg:py-section">
              {/* Mobile stacked */}
              <article className="lg:hidden bg-surface-container-low rounded-sm border border-outline-variant shadow-lg p-gutter-md flex flex-col gap-gutter-md">
                <div>
                  <Editable
                    editKey={`memory.${memory.id}.date`}
                    value={memory.date ? formatLongDate(memory.date) : '[Add Date]'}
                    as="span"
                    className="font-label text-label-md uppercase text-primary"
                  />
                  <Editable
                    editKey={`memory.${memory.id}.detailTitle`}
                    value={memory.title}
                    as="h1"
                    id={titleId}
                    className="font-display text-headline-lg-mobile text-on-surface mt-1"
                  />
                  <div className="flex items-center gap-gutter-xs text-on-surface-variant mt-1">
                    <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                    <Editable
                      editKey={`memory.${memory.id}.location`}
                      value={memory.location}
                      as="span"
                      className="font-body text-body-sm"
                    />
                  </div>
                </div>

                <Photo
                  src={memory.photos[0]?.src}
                  alt={memory.photos[0]?.alt ?? memory.title}
                  fit={memory.photos[0]?.fit ?? 'cover'}
                  position={memory.photos[0]?.position ?? 'top'}
                  className="w-full h-72"
                />

                <div>
                  <h2 className="font-label text-label-md uppercase text-on-surface-variant mb-1">
                    Personal Story
                  </h2>
                  <Editable
                    editKey={`memory.${memory.id}.description`}
                    value={memory.description}
                    multiline
                    className="font-body text-body-md text-on-surface text-pretty"
                  />
                </div>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  {[1, 2].map((index) => {
                    const photo = memory.photos[index];
                    return (
                      <div
                        key={index}
                        className="bg-surface-container p-2 rounded-xs border border-outline-variant"
                      >
                        <Photo
                          src={photo?.src}
                          alt={photo?.alt ?? `Additional Polaroid ${index}`}
                          fit="contain"
                          className="w-full h-44 mb-1"
                        />
                        <Editable
                          editKey={`memory.${memory.id}.photoCaption.${index}`}
                          value={photo?.caption ?? (index === 1 ? 'Golden hour' : 'Keepsake')}
                          className="font-script text-script-md text-on-surface text-center"
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="bg-surface-container/75 p-gutter-md rounded-xs border border-outline-variant">
                  <span className="font-label text-label-md uppercase text-on-surface-variant">
                    Handwritten Note
                  </span>
                  <Editable
                    editKey={`memory.${memory.id}.handwrittenNote`}
                    value={memory.handwrittenNote ?? ''}
                    className="font-script text-script-lg text-on-surface mt-1"
                  />
                </div>

                <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                  <button
                    type="button"
                    disabled={!adjacent.prev}
                    onClick={() => adjacent.prev && onOpen(adjacent.prev)}
                    className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-surface-container text-on-surface border border-outline text-body-sm font-semibold disabled:opacity-50"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    disabled={!adjacent.next}
                    onClick={() => adjacent.next && onOpen(adjacent.next)}
                    className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-primary text-on-primary text-body-sm font-semibold disabled:opacity-50"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>

              {/* Desktop two-page spread */}
              <article className="hidden lg:grid bg-surface-container-low rounded-sm border border-outline-variant shadow-xl p-gutter-xl grid-cols-12 gap-gutter-xl relative">
                <div className="col-span-7 flex flex-col gap-gutter-xl">
                  <div className="bg-surface-container p-3 rounded-xs border border-outline-variant shadow-md relative">
                    <WashiTape className="w-20 h-5 absolute -top-2.5 left-12 -rotate-2" />
                    <Photo
                      src={memory.photos[0]?.src}
                      alt={memory.photos[0]?.alt ?? memory.title}
                      fit={memory.photos[0]?.fit ?? 'cover'}
                      position={memory.photos[0]?.position ?? 'top'}
                      className="w-full h-80"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-gutter-lg">
                    {[1, 2].map((index) => {
                      const photo = memory.photos[index];
                      const rotate = index === 1 ? '-rotate-2' : 'rotate-2';
                      const tapeRotate = index === 1 ? 'rotate-2' : '-rotate-2';
                      return (
                        <div
                          key={index}
                          className={`bg-surface-container-low p-3 pb-gutter-md rounded-xs border border-outline-variant shadow-md relative ${rotate}`}
                        >
                          <WashiTape
                            className={`w-14 h-4 absolute -top-2 left-1/2 -translate-x-1/2 ${tapeRotate}`}
                          />
                          <Photo
                            src={photo?.src}
                            alt={photo?.alt ?? `Additional Polaroid ${index}`}
                            fit="contain"
                            className="w-full h-56 mb-2"
                          />
                          <Editable
                            editKey={`memory.${memory.id}.photoCaption.${index}`}
                            value={
                              photo?.caption ??
                              (index === 1 ? 'Golden hour view' : 'A moment to keep')
                            }
                            className="font-script text-script-md text-on-surface text-center"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="col-span-5 flex flex-col justify-between gap-gutter-lg border-l border-dashed border-outline-variant pl-gutter-xl">
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <Editable
                        editKey={`memory.${memory.id}.date`}
                        value={memory.date ? formatLongDate(memory.date) : '[Add Date]'}
                        as="span"
                        className="font-label text-label-md uppercase text-primary"
                      />
                      <span className="px-gutter-sm py-1 border border-dashed border-outline rounded-xs font-label text-label-md uppercase text-on-surface-variant">
                        Memory
                      </span>
                    </div>

                    <Editable
                      editKey={`memory.${memory.id}.detailTitle`}
                      value={memory.title}
                      as="h1"
                      id={titleId}
                      className="font-display text-headline-lg text-on-surface"
                    />

                    <div className="flex items-center gap-gutter-xs text-on-surface-variant">
                      <MapPin className="w-[18px] h-[18px] text-primary" aria-hidden="true" />
                      <Editable
                        editKey={`memory.${memory.id}.location`}
                        value={memory.location}
                        as="span"
                        className="font-label text-label-md uppercase"
                      />
                    </div>

                    <div className="border-t border-outline-variant pt-gutter-md">
                      <h2 className="font-label text-label-md uppercase text-on-surface-variant mb-2">
                        Personal Story
                      </h2>
                      <Editable
                        editKey={`memory.${memory.id}.description`}
                        value={memory.description}
                        multiline
                        className="font-body text-body-md text-on-surface text-pretty leading-relaxed p-1 -m-1"
                      />
                    </div>

                    <div className="bg-surface-container p-gutter-md rounded-xs border border-outline-variant -rotate-1 mt-gutter-sm">
                      <span className="font-label text-label-md uppercase text-on-surface">
                        Handwritten Note
                      </span>
                      <Editable
                        editKey={`memory.${memory.id}.handwrittenNote`}
                        value={memory.handwrittenNote ?? ''}
                        className="font-script text-script-lg text-on-surface mt-1"
                      />
                    </div>
                  </div>

                  <div className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                    <button
                      type="button"
                      disabled={!adjacent.prev}
                      onClick={() => adjacent.prev && onOpen(adjacent.prev)}
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-surface-container text-on-surface border border-outline hover:bg-surface-container-high transition-colors duration-state-change disabled:opacity-50"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      <span className="font-body text-body-sm">Previous</span>
                    </button>
                    <button
                      type="button"
                      disabled={!adjacent.next}
                      onClick={() => adjacent.next && onOpen(adjacent.next)}
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-primary text-on-primary hover:opacity-95 transition-opacity duration-state-change disabled:opacity-50"
                    >
                      <span className="font-body text-body-sm">Next Memory</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
