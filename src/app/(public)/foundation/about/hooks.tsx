'use client';
import { createContext, useContext } from 'react';

const useAboutPublic = () => {
  return {};
};

const AboutPublicContext = createContext<ReturnType<typeof useAboutPublic> | undefined>(undefined);
export const AboutPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useAboutPublic();
  return <AboutPublicContext.Provider value={value}>{children}</AboutPublicContext.Provider>;
};
export const useAboutPublicContext = () => {
  const context = useContext(AboutPublicContext);
  if (!context) throw new Error('AboutPublicContext must be used within AboutPublicProvider');
  return context;
};
export default useAboutPublicContext;
