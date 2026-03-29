'use client';
import { createContext, useContext } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import useSiteSettings from '@/services/site-settings/useSiteSettings';
import useUpdateSiteSettings from '@/services/site-settings/useUpdateSiteSettings';
import { TSiteSettings } from '@/services/site-settings/types';

const useSiteSettingsManagement = () => {
  const queryClient = useQueryClient();
  const { data: dataSiteSettings, isPending: isLoadingSiteSettings } = useSiteSettings();
  const { mutate: mutateUpdateSiteSettings, isPending: isLoadingUpdateSiteSettings } =
    useUpdateSiteSettings({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['useSiteSettings'] });
        toast.success('Site settings berhasil diperbarui');
      },
      onError: (error) => toast.error(error as string),
    });
  const onSubmit = (data: Partial<TSiteSettings>) => {
    mutateUpdateSiteSettings(data);
  };
  return {
    dataSiteSettings,
    isLoadingSiteSettings,
    mutateUpdateSiteSettings,
    isLoadingUpdateSiteSettings,
    onSubmit,
  };
};

const SiteSettingsManagementContext = createContext<
  ReturnType<typeof useSiteSettingsManagement> | undefined
>(undefined);
export const SiteSettingsManagementProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useSiteSettingsManagement();
  return (
    <SiteSettingsManagementContext.Provider value={value}>
      {children}
    </SiteSettingsManagementContext.Provider>
  );
};
export const useSiteSettingsManagementContext = () => {
  const context = useContext(SiteSettingsManagementContext);
  if (!context)
    throw new Error(
      'SiteSettingsManagementContext must be used within SiteSettingsManagementProvider',
    );
  return context;
};
export default useSiteSettingsManagementContext;
