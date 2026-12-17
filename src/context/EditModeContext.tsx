import { createContext, useContext, type ReactNode } from 'react';
import { useEditMode, type EditModeApi } from '@/hooks/useEditMode';

const EditModeContext = createContext<EditModeApi | null>(null);

export function EditModeProvider({ children }: { children: ReactNode }) {
  const api = useEditMode();
  return <EditModeContext.Provider value={api}>{children}</EditModeContext.Provider>;
}

export function useEditModeContext() {
  const ctx = useContext(EditModeContext);
  if (!ctx) throw new Error('useEditModeContext must be used within EditModeProvider');
  return ctx;
}
