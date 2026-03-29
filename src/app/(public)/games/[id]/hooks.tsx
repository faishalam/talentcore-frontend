'use client';
import { createContext, useContext } from 'react';

const useGameDetailPublic = () => {
  return {};
};

const GameDetailPublicContext = createContext<ReturnType<typeof useGameDetailPublic> | undefined>(
  undefined,
);
export const GameDetailPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useGameDetailPublic();
  return (
    <GameDetailPublicContext.Provider value={value}>{children}</GameDetailPublicContext.Provider>
  );
};
export const useGameDetailPublicContext = () => {
  const context = useContext(GameDetailPublicContext);
  if (!context)
    throw new Error('GameDetailPublicContext must be used within GameDetailPublicProvider');
  return context;
};
export default useGameDetailPublicContext;
