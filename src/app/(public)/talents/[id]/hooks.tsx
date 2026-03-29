'use client';
import { createContext, useContext } from 'react';

const useTalentProfilePublic = () => {
  return {};
};

const TalentProfilePublicContext = createContext<
  ReturnType<typeof useTalentProfilePublic> | undefined
>(undefined);
export const TalentProfilePublicProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useTalentProfilePublic();
  return (
    <TalentProfilePublicContext.Provider value={value}>
      {children}
    </TalentProfilePublicContext.Provider>
  );
};
export const useTalentProfilePublicContext = () => {
  const context = useContext(TalentProfilePublicContext);
  if (!context)
    throw new Error('TalentProfilePublicContext must be used within TalentProfilePublicProvider');
  return context;
};
export default useTalentProfilePublicContext;
