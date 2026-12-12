import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { DashboardTab, FertilizerPrefill, PageId } from '../types';

interface AppContextValue {
  currentPage: PageId;
  dashboardTab: DashboardTab;
  navigate: (page: PageId, options?: { dashboardTab?: DashboardTab }) => void;
  setDashboardTab: (tab: DashboardTab) => void;
  fertilizerPrefill: FertilizerPrefill | null;
  openFertilizerWithContext: (prefill: FertilizerPrefill, inDashboard?: boolean) => void;
  clearFertilizerPrefill: () => void;
}

const VALID_PAGES = new Set<PageId>([
  'home',
  'about',
  'plant-doctor',
  'fertilizers',
  'crops',
  'pests',
  'organic',
  'safety',
  'dashboard',
]);

function readPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (raw === 'login' || raw === 'register' || raw === 'forgot-password') {
    return 'dashboard';
  }
  if (VALID_PAGES.has(raw as PageId)) {
    return raw as PageId;
  }
  return 'home';
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageId>(() => readPageFromHash());
  const [dashboardTab, setDashboardTab] = useState<DashboardTab>('overview');
  const [fertilizerPrefill, setFertilizerPrefill] = useState<FertilizerPrefill | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (page: PageId, options?: { dashboardTab?: DashboardTab }) => {
      if (options?.dashboardTab) {
        setDashboardTab(options.dashboardTab);
      }
      setCurrentPage(page);
      const targetHash = page === 'home' ? '#/' : `#/${page}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const openFertilizerWithContext = useCallback(
    (prefill: FertilizerPrefill, inDashboard = false) => {
      setFertilizerPrefill(prefill);
      if (inDashboard) {
        setDashboardTab('fertilizers');
        if (currentPage !== 'dashboard') {
          navigate('dashboard', { dashboardTab: 'fertilizers' });
        }
      } else {
        navigate('fertilizers');
      }
    },
    [currentPage, navigate]
  );

  const clearFertilizerPrefill = useCallback(() => {
    setFertilizerPrefill(null);
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentPage,
        dashboardTab,
        navigate,
        setDashboardTab,
        fertilizerPrefill,
        openFertilizerWithContext,
        clearFertilizerPrefill,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
