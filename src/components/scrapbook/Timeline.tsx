import { Coffee, Heart, Plus } from 'lucide-react';
import { memories, type Memory } from '@/data/memories';
import { siteContent } from '@/data/content';
import { Editable } from '@/components/ui/Editable';
import { Reveal } from '@/components/ui/Reveal';
import { MemoryCard } from './MemoryCard';

interface TimelineProps {
  onOpenMemory: (id: string) => void;
}

function SpineMarker({ icon }: { icon?: 'heart' | 'coffee' | 'plus' }) {
  if (icon === 'plus') {
    return (
      <div className="w-10 h-10 rounded-full bg-surface-container-low text-primary border-2 border-dashed border-primary shadow-sm flex items-center justify-center">
        <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="w-10 h-10 rounded-full bg-primary text-on-primary border-2 border-surface-container-low shadow-md flex items-center justify-center">
      {icon === 'coffee' ? (
        <Coffee className="w-[18px] h-[18px]" aria-hidden="true" />
      ) : (
        <Heart className="w-[18px] h-[18px] fill-current" aria-hidden="true" />
      )}
    </div>
  );
}

function MarginNote({ memory, tilt }: { memory: Memory; tilt: 'left' | 'right' }) {
  if (!memory.marginNote) return null;
  return (
    <div
      className={`bg-surface-container p-gutter-md rounded-xs border border-outline-variant max-w-xs ${
        tilt === 'right' ? 'rotate-1' : '-rotate-2'
      }`}
    >
      <span className="font-label text-label-md uppercase text-on-surface">
        {memory.marginNote.label}
      </span>
      <Editable
        editKey={`memory.${memory.id}.marginNote`}
        value={memory.marginNote.text}
        className="font-script text-script-md text-on-surface mt-1"
      />
    </div>
  );
}

export function Timeline({ onOpenMemory }: TimelineProps) {
  return (
    <section id="timeline" className="flex-1 max-w-5xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-gutter-xl lg:py-section">
      <Reveal className="text-center mb-gutter-xl lg:mb-16 flex flex-col items-center gap-gutter-xs lg:gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-primary lg:hidden">
          {siteContent.timeline.eyebrowMobile}
        </span>
        <span className="hidden lg:inline font-label text-label-md uppercase text-primary">
          {siteContent.timeline.eyebrow}
        </span>
        <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          {siteContent.timeline.heading}
        </h2>
        <p className="hidden lg:block font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
          {siteContent.timeline.description}
        </p>
      </Reveal>

      {/* Mobile timeline */}
      <div className="lg:hidden relative pl-6 border-l-2 border-dashed border-outline flex flex-col gap-gutter-xl">
        {memories.map((memory) => (
          <Reveal key={memory.id} className="relative">
            <div
              className={`w-4 h-4 rounded-full absolute -left-[33px] top-6 ${
                memory.isPlaceholder
                  ? 'bg-surface-container-low border-2 border-primary'
                  : 'bg-primary border-2 border-surface-container-low'
              }`}
              aria-hidden="true"
            />
            <MemoryCard memory={memory} onOpen={onOpenMemory} variant="mobile" />
          </Reveal>
        ))}
      </div>

      {/* Desktop timeline — all memories, alternating sides */}
      <div className="hidden lg:block relative">
        <div
          className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-0 border-l-2 border-dashed border-outline"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-16">
          {memories.map((memory, index) => {
            const cardOnLeft = index % 2 === 0;
            const spineIcon = memory.isPlaceholder ? 'plus' : memory.icon ?? (cardOnLeft ? 'heart' : 'coffee');

            return (
              <Reveal
                key={memory.id}
                className="grid grid-cols-12 items-center gap-gutter-lg relative"
              >
                {cardOnLeft ? (
                  <>
                    <div className="col-span-5">
                      <div className="-rotate-1 hover:rotate-0 transition-transform duration-card-lift ease-card-lift">
                        <MemoryCard memory={memory} onOpen={onOpenMemory} />
                      </div>
                    </div>
                    <div className="col-span-2 flex justify-center z-10">
                      <SpineMarker icon={spineIcon} />
                    </div>
                    <div className="col-span-5 pl-gutter-md">
                      <MarginNote memory={memory} tilt="right" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col-span-5 flex justify-end pr-gutter-md">
                      <MarginNote memory={memory} tilt="left" />
                    </div>
                    <div className="col-span-2 flex justify-center z-10">
                      <SpineMarker icon={spineIcon} />
                    </div>
                    <div className="col-span-5">
                      <div className="rotate-1 hover:rotate-0 transition-transform duration-card-lift ease-card-lift">
                        <div className="[&_.washi-tape]:left-auto [&_.washi-tape]:right-8 [&_.washi-tape]:rotate-3">
                          <MemoryCard memory={memory} onOpen={onOpenMemory} />
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
