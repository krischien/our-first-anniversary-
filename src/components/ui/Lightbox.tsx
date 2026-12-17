import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { Photo } from './Photo';

interface LightboxProps {
  open: boolean;
  src?: string;
  alt: string;
  caption: string;
  onClose: () => void;
}

export function Lightbox({ open, src, alt, caption, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 bg-on-surface/75 flex items-center justify-center p-gutter-md lg:p-gutter-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded photograph"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="bg-surface-container-low p-gutter-lg rounded-xs border border-outline-variant shadow-2xl max-w-lg w-full relative"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              aria-label="Close photo"
              onClick={onClose}
              className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-primary text-on-primary shadow-md flex items-center justify-center"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <Photo src={src} alt={alt} fit="contain" className="w-full h-80 mb-gutter-md" />
            <p className="font-script text-script-lg text-on-surface text-center">{caption}</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
