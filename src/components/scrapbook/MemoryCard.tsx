import { ArrowRight, Pencil, Plus } from 'lucide-react';
import type { Memory } from '@/data/memories';
import { formatLongDate, formatShortBadge } from '@/utils/dates';
import { Editable } from '@/components/ui/Editable';
import { Photo } from '@/components/ui/Photo';
import { WashiTape } from '@/components/ui/WashiTape';

interface MemoryCardProps {
  memory: Memory;
  onOpen: (id: string) => void;
  variant?: 'desktop' | 'mobile';
}

export function MemoryCard({ memory, onOpen, variant = 'desktop' }: MemoryCardProps) {
  if (variant === 'mobile') {
    return (
      <article
        className={`bg-surface-container-low p-gutter-md rounded-sm border shadow-md relative flex flex-col gap-gutter-sm ${
          memory.isPlaceholder ? 'border-2 border-dashed border-outline shadow-sm bg-surface-container-low/90' : 'border-outline-variant'
        }`}
      >
        <div className="flex items-start justify-between gap-gutter-sm">
          <div>
            {memory.isPlaceholder ? (
              <Editable
                editKey={`memory.${memory.id}.dateLabel`}
                value="[Add Date]"
                as="span"
                className="font-label text-label-md uppercase text-primary"
              />
            ) : (
              <span className="font-label text-label-md uppercase text-primary">
                {formatLongDate(memory.date)}
              </span>
            )}
            <Editable
              editKey={`memory.${memory.id}.title`}
              value={memory.title}
              as="h2"
              className="font-headline text-headline-sm text-on-surface"
            />
          </div>
          {!memory.isPlaceholder ? (
            <span className="px-2 py-0.5 border border-dashed border-outline rounded-xs font-label text-label-md uppercase text-on-surface-variant shrink-0">
              {formatShortBadge(memory.date)}
            </span>
          ) : null}
        </div>

        {memory.isPlaceholder ? (
          <div className="w-full h-36 bg-surface-container rounded-xs border border-dashed border-outline flex flex-col items-center justify-center text-on-surface">
            <Plus className="w-7 h-7 mb-1" aria-hidden="true" />
            <span className="font-body text-body-sm">Photo Placeholder</span>
          </div>
        ) : (
          <Photo
            src={memory.photos[0]?.src}
            alt={memory.photos[0]?.alt ?? memory.title}
            fit="contain"
            className="w-full h-64"
          />
        )}

        <Editable
          editKey={`memory.${memory.id}.caption`}
          value={memory.caption ?? ''}
          className="font-script text-script-md text-on-surface-variant"
        />

        {!memory.isPlaceholder ? (
          <button
            type="button"
            onClick={() => onOpen(memory.id)}
            className="min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-primary text-on-primary text-body-sm font-body font-semibold"
          >
            <span>Open Memory</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : null}
      </article>
    );
  }

  if (memory.isPlaceholder) {
    return (
      <article className="bg-surface-container-low/90 p-gutter-lg rounded-sm border-2 border-dashed border-outline shadow-md flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between gap-gutter-sm">
          <div>
            <Editable
              editKey={`memory.${memory.id}.dateLabel`}
              value="[Add Date]"
              as="span"
              className="font-label text-label-md uppercase text-primary"
            />
            <Editable
              editKey={`memory.${memory.id}.title`}
              value={memory.title}
              as="h2"
              className="font-headline text-headline-md text-on-surface mt-1"
            />
          </div>
          <span className="px-gutter-sm py-1 bg-surface-container-low border border-dashed border-outline rounded-xs font-label text-label-md uppercase text-on-surface shrink-0">
            NEW
          </span>
        </header>

        <div className="w-full h-44 bg-surface-container rounded-xs border border-dashed border-outline flex flex-col items-center justify-center gap-gutter-xs text-on-surface">
          <Plus className="w-8 h-8" aria-hidden="true" />
          <span className="font-body text-body-sm">Replaceable Photo Placeholder</span>
        </div>

        <Editable
          editKey={`memory.${memory.id}.caption`}
          value={memory.caption ?? ''}
          className="font-script text-script-md text-on-surface-variant"
        />

        <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
          <span className="font-body text-body-sm text-on-surface-variant">Editable future entry</span>
          <button
            type="button"
            onClick={() => onOpen(memory.id)}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-surface-container text-on-surface border border-outline text-body-sm font-body font-semibold hover:bg-surface-container-high transition-colors duration-state-change"
          >
            <span>Edit Template</span>
            <Pencil className="w-4 h-4" aria-hidden="true" />
          </button>
        </footer>
      </article>
    );
  }

  const secondary = memory.photos[1];
  const showPair = Boolean(secondary);

  return (
    <article className="bg-surface-container-low p-gutter-lg rounded-sm border border-outline-variant shadow-lg hover:rotate-0 transition-transform duration-card-lift ease-card-lift relative flex flex-col gap-gutter-md">
      <WashiTape className="w-16 h-5 absolute -top-2.5 left-8 -rotate-3" />
      <header className="flex items-center justify-between gap-gutter-sm">
        <div>
          <span className="font-label text-label-md uppercase text-primary">
            {formatLongDate(memory.date)}
          </span>
          <h2 className="font-headline text-headline-md text-on-surface mt-1">{memory.title}</h2>
        </div>
        <span className="px-gutter-sm py-1 bg-surface-container-low border border-dashed border-outline rounded-xs font-label text-label-md uppercase text-on-surface shrink-0">
          {formatShortBadge(memory.date)}
        </span>
      </header>

      {showPair ? (
        <div className="grid grid-cols-3 gap-gutter-sm">
          <Photo
            src={memory.photos[0]?.src}
            alt={memory.photos[0]?.alt ?? memory.title}
            fit="contain"
            className="col-span-2 w-full h-64"
          />
          <Photo
            src={secondary?.src}
            alt={secondary?.alt ?? `${memory.title} secondary`}
            fit="contain"
            className="col-span-1 w-full h-64"
          />
        </div>
      ) : (
        <Photo
          src={memory.photos[0]?.src}
          alt={memory.photos[0]?.alt ?? memory.title}
          fit="contain"
          className="w-full h-64"
        />
      )}

      <Editable
        editKey={`memory.${memory.id}.caption`}
        value={memory.caption ?? ''}
        className="font-script text-script-md text-on-surface-variant"
      />

      <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
        <span className="font-body text-body-sm text-on-surface-variant">Click to open page</span>
        <button
          type="button"
          onClick={() => onOpen(memory.id)}
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-primary text-on-primary text-body-sm font-body hover:opacity-95 transition-opacity duration-state-change"
        >
          <span>Open Memory</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
}
