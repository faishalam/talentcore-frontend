'use client';
import { createContext, useContext } from 'react';

const useTalentApplicationPublic = () => {
  return {};
};

const TalentApplicationPublicContext = createContext<
  ReturnType<typeof useTalentApplicationPublic> | undefined
>(undefined);
export const TalentApplicationPublicProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useTalentApplicationPublic();
  return (
    <TalentApplicationPublicContext.Provider value={value}>
      {children}
    </TalentApplicationPublicContext.Provider>
  );
};
export const useTalentApplicationPublicContext = () => {
  const context = useContext(TalentApplicationPublicContext);
  if (!context)
    throw new Error(
      'TalentApplicationPublicContext must be used within TalentApplicationPublicProvider',
    );
  return context;
};
export default useTalentApplicationPublicContext;
