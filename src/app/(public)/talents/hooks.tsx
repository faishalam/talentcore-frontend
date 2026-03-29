'use client';
import { createContext, useContext } from 'react';

const useTalentsPublic = () => {
  return {};
};

const TalentsPublicContext = createContext<ReturnType<typeof useTalentsPublic> | undefined>(
  undefined,
);
export const TalentsPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTalentsPublic();
  return <TalentsPublicContext.Provider value={value}>{children}</TalentsPublicContext.Provider>;
};
export const useTalentsPublicContext = () => {
  const context = useContext(TalentsPublicContext);
  if (!context) throw new Error('TalentsPublicContext must be used within TalentsPublicProvider');
  return context;
};
export default useTalentsPublicContext;
