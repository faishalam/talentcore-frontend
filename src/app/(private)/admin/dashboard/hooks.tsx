'use client';

import { createContext, useContext } from 'react';
import { useRouter } from 'next/navigation';
import useDashboardOverview from '@/services/dashboard/useDashboardOverview';

const useDashboard = () => {
  const router = useRouter();
  const { data: dataDashboardOverview, isPending: isLoadingDataDashboardOverview } =
    useDashboardOverview();

  return {
    dataDashboardOverview,
    isLoadingDataDashboardOverview,
    router,
  };
};

const DashboardContext = createContext<ReturnType<typeof useDashboard> | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useDashboard();
  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
};

export const useDashboardContext = () => {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('DashboardContext must be used within DashboardProvider');
  }
  return context;
};

export default useDashboardContext;
