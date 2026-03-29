'use client';
import { createContext, useContext } from 'react';

const useProgramsPublic = () => {
  return {};
};

const ProgramsPublicContext = createContext<ReturnType<typeof useProgramsPublic> | undefined>(
  undefined,
);
export const ProgramsPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useProgramsPublic();
  return <ProgramsPublicContext.Provider value={value}>{children}</ProgramsPublicContext.Provider>;
};
export const useProgramsPublicContext = () => {
  const context = useContext(ProgramsPublicContext);
  if (!context) throw new Error('ProgramsPublicContext must be used within ProgramsPublicProvider');
  return context;
};
export default useProgramsPublicContext;
