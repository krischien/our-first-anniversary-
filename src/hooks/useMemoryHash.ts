import { useCallback, useEffect, useState } from 'react';
import { getMemoryById } from '@/data/memories';

function parseMemoryHash(hash: string): string | null {
  const match = hash.match(/^#memory\/([a-z0-9-]+)$/i);
  if (!match) return null;
  const id = match[1];
  return getMemoryById(id) ? id : null;
}

export function useMemoryHash() {
  const [memoryId, setMemoryId] = useState<string | null>(() =>
    typeof window !== 'undefined' ? parseMemoryHash(window.location.hash) : null,
  );

  useEffect(() => {
    const onHashChange = () => setMemoryId(parseMemoryHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openMemory = useCallback((id: string) => {
    const next = `#memory/${id}`;
    if (window.location.hash === next) {
      setMemoryId(id);
      return;
    }
    window.location.hash = next;
  }, []);

  const closeMemory = useCallback(() => {
    if (!parseMemoryHash(window.location.hash) && memoryId === null) return;
    setMemoryId(null);
    if (window.location.hash) {
      history.pushState('', document.title, `${window.location.pathname}${window.location.search}`);
    }
  }, [memoryId]);

  return { memoryId, openMemory, closeMemory };
}
