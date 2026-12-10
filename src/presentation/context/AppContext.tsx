import { createContext, useContext, type ReactNode } from 'react';
import type { ReportRepository } from '../../application/types/reportRepository';
import type { SessionService } from '../../application/types/sessionService';
import type { TendidoClient } from '../../infrastructure/types/supabase';

interface AppContextValue {
  repository: ReportRepository;
  session:    SessionService;
  client:     TendidoClient;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({
  repository, session, client, children,
}: AppContextValue & { children: ReactNode }) {
  return (
    <AppContext.Provider value={{ repository, session, client }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider');
  return ctx;
}
