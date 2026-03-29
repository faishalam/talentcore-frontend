'use client';
import { createContext, useContext } from 'react';

const useContactPublic = () => {
  return {};
};

const ContactPublicContext = createContext<ReturnType<typeof useContactPublic> | undefined>(
  undefined,
);
export const ContactPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useContactPublic();
  return <ContactPublicContext.Provider value={value}>{children}</ContactPublicContext.Provider>;
};
export const useContactPublicContext = () => {
  const context = useContext(ContactPublicContext);
  if (!context) throw new Error('ContactPublicContext must be used within ContactPublicProvider');
  return context;
};
export default useContactPublicContext;
