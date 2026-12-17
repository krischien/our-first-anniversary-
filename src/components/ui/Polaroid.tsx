import type { ReactNode } from 'react';
import { WashiTape } from './WashiTape';
import { Photo } from './Photo';
import { Editable } from './Editable';

interface PolaroidProps {
  src?: string;
  alt: string;
  caption: string;
  editKey?: string;
  rotateClass?: string;
  imageClassName?: string;
  className?: string;
  tapeClassName?: string;
  onOpen?: () => void;
  children?: ReactNode;
}

export function Polaroid({
  src,
  alt,
  caption,
  editKey,
  rotateClass = '',
  imageClassName = 'w-full h-48',
  className = '',
  tapeClassName = 'w-16 h-5 absolute -top-2.5 left-1/2 -translate-x-1/2',
  onOpen,
  children,
}: PolaroidProps) {
  const interactive = Boolean(onOpen);

  return (
    <article
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={
        interactive
          ? (event) => {
              const target = event.target as HTMLElement;
              if (target.isContentEditable) return;
              onOpen?.();
            }
          : undefined
      }
      onKeyDown={
        interactive
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onOpen?.();
              }
            }
          : undefined
      }
      className={`bg-surface-container-low p-3 pb-gutter-lg rounded-xs border border-outline-variant shadow-lg relative transition-transform duration-card-lift ease-card-lift hover:rotate-0 ${rotateClass} ${interactive ? 'cursor-pointer hover:-translate-y-1' : ''} ${className}`}
    >
      <WashiTape className={tapeClassName} />
      <Photo src={src} alt={alt} className={`${imageClassName} mb-3`} />
      {editKey ? (
        <Editable
          editKey={editKey}
          value={caption}
          className="font-script text-script-md text-on-surface text-center"
        />
      ) : (
        <p className="font-script text-script-md text-on-surface text-center">{caption}</p>
      )}
      {children}
    </article>
  );
}
