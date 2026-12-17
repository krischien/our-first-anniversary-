import { useState } from 'react';
import { ImagePlus } from 'lucide-react';

interface PhotoProps {
  src?: string;
  alt: string;
  className?: string;
  placeholderLabel?: string;
  /** cover crops to fill; contain shows the full photo (better for tall phone shots). */
  fit?: 'cover' | 'contain';
  /** Focal point when using cover (e.g. top keeps faces in tall selfies). */
  position?: 'center' | 'top' | 'bottom';
}

export function Photo({
  src,
  alt,
  className = '',
  placeholderLabel = 'Replaceable Photo Placeholder',
  fit = 'cover',
  position = 'center',
}: PhotoProps) {
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !src || failed;
  const fitClass = fit === 'contain' ? 'object-contain bg-surface-container' : 'object-cover';
  const positionClass =
    position === 'top' ? 'object-top' : position === 'bottom' ? 'object-bottom' : 'object-center';

  if (showPlaceholder) {
    return (
      <div
        className={`bg-surface-container rounded-xs border border-dashed border-outline flex flex-col items-center justify-center gap-gutter-xs text-on-surface ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImagePlus className="w-8 h-8" aria-hidden="true" />
        <span className="font-body text-body-sm text-center px-2">{placeholderLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${fitClass} ${positionClass} rounded-xs border border-outline-variant ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
