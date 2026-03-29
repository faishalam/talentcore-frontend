'use client';
import { createContext, useContext } from 'react';

const useStaffApplicationPublic = () => {
  return {};
};

const StaffApplicationPublicContext = createContext<
  ReturnType<typeof useStaffApplicationPublic> | undefined
>(undefined);
export const StaffApplicationPublicProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const value = useStaffApplicationPublic();
  return (
    <StaffApplicationPublicContext.Provider value={value}>
      {children}
    </StaffApplicationPublicContext.Provider>
  );
};
export const useStaffApplicationPublicContext = () => {
  const context = useContext(StaffApplicationPublicContext);
  if (!context)
    throw new Error(
      'StaffApplicationPublicContext must be used within StaffApplicationPublicProvider',
    );
  return context;
};
export default useStaffApplicationPublicContext;
