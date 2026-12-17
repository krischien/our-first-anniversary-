import { useCallback, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'olbom-edits';

type EditStore = Record<string, string>;

function readStore(): EditStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') return parsed as EditStore;
  } catch {
    /* ignore corrupt storage */
  }
  return {};
}

function writeStore(store: EditStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function useEditMode() {
  const [enabled, setEnabled] = useState(false);
  const [edits, setEdits] = useState<EditStore>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setEnabled(params.get('edit') === '1');
    setEdits(readStore());
  }, []);

  const getEdit = useCallback(
    (key: string, fallback: string) => edits[key] ?? fallback,
    [edits],
  );

  const setEdit = useCallback((key: string, value: string) => {
    setEdits((prev) => {
      const next = { ...prev, [key]: value };
      writeStore(next);
      return next;
    });
  }, []);

  const resetEdits = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setEdits({});
  }, []);

  return useMemo(
    () => ({ enabled, getEdit, setEdit, resetEdits, hasEdits: Object.keys(edits).length > 0 }),
    [enabled, getEdit, setEdit, resetEdits, edits],
  );
}

export type EditModeApi = ReturnType<typeof useEditMode>;
