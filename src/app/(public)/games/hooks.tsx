'use client';
import { createContext, useContext } from 'react';

const useGamesPublic = () => {
  return {};
};

const GamesPublicContext = createContext<ReturnType<typeof useGamesPublic> | undefined>(undefined);
export const GamesPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useGamesPublic();
  return <GamesPublicContext.Provider value={value}>{children}</GamesPublicContext.Provider>;
};
export const useGamesPublicContext = () => {
  const context = useContext(GamesPublicContext);
  if (!context) throw new Error('GamesPublicContext must be used within GamesPublicProvider');
  return context;
};
export default useGamesPublicContext;
