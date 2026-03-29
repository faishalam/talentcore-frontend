'use client';

import { createContext, useContext } from 'react';

const useDashboard = () => {
  return {};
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
