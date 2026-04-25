'use client';
import useFormPersist from 'react-hook-form-persist';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useTeamById from '@/services/teams/useTeamById';
import useTeamCreate from '@/services/teams/useTeamCreate';
import useTeamUpdate from '@/services/teams/useTeamUpdate';
import useTalentGameFilter from '@/services/talents/useTalentGameFilter';
import useTalentList from '@/services/talents/useTalentList';
import { teamFormSchema, TTeamForm, TTeamMember } from './validator';
import useGlobalContext from '@/app/(private)/hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import { useDebounce } from '@/utils/useDebounce';
import useTeamUpload from '@/services/teams/useTeamUpload';

const useTeamDetail = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const { id } = useParams() as { id: string };
  const { teamFormMode: mode } = useGlobalContext();
  const isUpdate = mode === 'update';
  const isView = mode === 'view';

  const [showAssignTalentModal, setShowAssignTalentModal] = useState(false);
  const [talentSearch, setTalentSearch] = useState('');
  const debouncedTalentSearch = useDebounce(talentSearch, 500);
  const [talentPage, setTalentPage] = useState(1);
  const [gameSearch, setGameSearch] = useState('');
  const debouncedGameSearch = useDebounce(gameSearch, 500);

  const {
    handleSubmit: handleSubmitTeamForm,
    setValue: setValueTeamForm,
    watch: watchTeamForm,
    control: controlTeamForm,
    reset: resetTeamForm,
    formState: { errors: errorsTeamForm },
  } = useForm<TTeamForm>({
    resolver: zodResolver(teamFormSchema),
    defaultValues: { team_members: [], is_active: true },
  });

  const PERSIST_KEY = 'create-team-form';

  useFormPersist(PERSIST_KEY, {
    watch: watchTeamForm,
    setValue: setValueTeamForm,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  });

  const { data: dataTeamById, isPending: isLoadingTeamById } = useTeamById(
    isUpdate || isView ? { params: { id } } : undefined,
  );

  // Game infinite scroll for CAutoComplete in modal
  const {
    options: gameOptions,
    fetchNextPage: fetchNextGamePage,
    hasNextPage: hasNextGamePage,
    isFetchingNextPage: isFetchingNextGamePage,
    isPending: isLoadingGameOptions,
  } = useTalentGameFilter({
    params: { search: debouncedGameSearch, limit: 5 },
  });

  const formMembers = watchTeamForm('team_members') ?? [];

  const { data: dataTalentList, isPending: isLoadingTalentList } = useTalentList(
    showAssignTalentModal
      ? { params: { page: talentPage, limit: 5, search: debouncedTalentSearch } }
      : undefined,
  );

  const talentMap = useMemo(() => {
    const map = new Map<string, { ign: string; fullname: string; photo_url: string }>();
    dataTalentList?.data?.forEach((t) => {
      map.set(t.id, { ign: t.ign, fullname: t.fullname, photo_url: t.photo_url });
    });
    dataTeamById?.team_members?.forEach((m) => {
      if (!map.has(m.talent_id)) {
        map.set(m.talent_id, {
          ign: m.talent_name ?? '-',
          fullname: m.talent_fullname ?? '',
          photo_url: '',
        });
      }
    });
    return map;
  }, [dataTalentList, dataTeamById]);

  const { mutate: mutateTeamCreate, isPending: isLoadingTeamCreate } = useTeamCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTeamList'] });
      queryClient.invalidateQueries({ queryKey: ['useTeamList'] });
      queryClient.invalidateQueries({ queryKey: ['useGameList'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentList'] });
      queryClient.invalidateQueries({ queryKey: ['useTeamStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useGameStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentStatistics'] });
      toast.success('Team created successfully');
      if (typeof window !== 'undefined') localStorage.removeItem(PERSIST_KEY);
      router.push('/admin/teams');
    },
    onError: (error) => {
      toast.error((error as { message?: string })?.message ?? 'Failed to create team');
    },
  });

  const { mutate: mutateTeamUpdate, isPending: isLoadingTeamUpdate } = useTeamUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTeamList'] });
      queryClient.invalidateQueries({ queryKey: ['useGameList'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentList'] });
      queryClient.invalidateQueries({ queryKey: ['useTeamById'] });
      queryClient.invalidateQueries({ queryKey: ['useTeamStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useGameStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentStatistics'] });
      toast.success('Team updated successfully');
      router.push('/admin/teams');
    },
    onError: (error) => {
      toast.error((error as { message?: string })?.message ?? 'Failed to update team');
    },
  });

  const { mutate: mutateUploadLogo, isPending: isLoadingUploadLogo } = useTeamUpload({
    onSuccess: (data) => {
      setValueTeamForm('preview_url', data.preview_url, {
        shouldDirty: true,
        shouldValidate: true,
      });
      setValueTeamForm('logo_url', data.presign_url, {
        shouldDirty: true,
        shouldValidate: true,
      });
      toast.success('Logo uploaded successfully');
    },
    onError: () => {
      toast.error('Failed to upload logo');
    },
  });

  const onSubmitTeamForm = (data: TTeamForm) => {
    modalWarningInfo.open({
      title: mode === 'create' ? 'Create Team' : 'Update Team',
      message:
        mode === 'create'
          ? 'Are you sure you want to create team ini?'
          : 'Are you sure you want to update team ini?',
      onConfirm: () => {
        if (mode === 'create') {
          mutateTeamCreate(data);
        } else if (mode === 'update' && id) {
          mutateTeamUpdate({ id, payload: data });
        }
      },
    });
  };

  const onAddMembers = (selections: TTeamMember[]) => {
    const current = watchTeamForm('team_members') ?? [];
    const existingKeys = new Set(current.map((m) => `${m.talent_id}:${m.game_id}`));
    const newMembers = selections.filter((s) => !existingKeys.has(`${s.talent_id}:${s.game_id}`));
    setValueTeamForm('team_members', [...current, ...newMembers]);
    setShowAssignTalentModal(false);
    setTalentSearch('');
    setTalentPage(1);
    setGameSearch('');
    if (newMembers.length > 0) {
      toast.success(`${newMembers.length} member ditambahkan ke roster`);
    }
  };

  const onRemoveMember = (talentId: string, gameId: string) => {
    const current = watchTeamForm('team_members') ?? [];
    setValueTeamForm(
      'team_members',
      current.filter((m) => !(m.talent_id === talentId && m.game_id === gameId)),
    );
  };

  useEffect(() => {
    if (dataTeamById && (mode === 'view' || mode === 'update')) {
      resetTeamForm({
        name: dataTeamById.name || '',
        description: dataTeamById.description || '',
        logo_url: dataTeamById.logo_url || '',
        team_members:
          dataTeamById.team_members?.map((m) => ({
            talent_id: m.talent_id,
            game_id: m.game_id,
            game_role_id: m.game_role_id,
            talent_name: m.talent_name || '',
            game_name: m.game_name || '',
            game_role_name: m.game_role_name || '',
          })) ?? [],
      });
      if (typeof window !== 'undefined') {
        localStorage.removeItem(PERSIST_KEY);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataTeamById, mode]);

  return {
    id,
    isUpdate,
    isView,
    dataTeamById,
    isLoadingTeamById,
    isLoadingTeamCreate,
    isLoadingTeamUpdate,
    onSubmitTeamForm,
    router,
    mode,
    handleSubmitTeamForm,
    setValueTeamForm,
    controlTeamForm,
    errorsTeamForm,
    watchTeamForm,
    // Roster form state
    formMembers,
    talentMap,
    onAddMembers,
    onRemoveMember,
    // Assign modal
    dataTalentList,
    isLoadingTalentList,
    talentPage,
    setTalentPage,
    showAssignTalentModal,
    setShowAssignTalentModal,
    talentSearch,
    setTalentSearch,
    // Game infinite scroll for modal
    gameOptions,
    isLoadingGameOptions,
    fetchNextGamePage,
    hasNextGamePage,
    isFetchingNextGamePage,
    gameSearch,
    setGameSearch,
    // Upload logo
    mutateUploadLogo,
    isLoadingUploadLogo,
  };
};

const TeamDetailContext = createContext<ReturnType<typeof useTeamDetail> | undefined>(undefined);
export const TeamDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTeamDetail();
  return <TeamDetailContext.Provider value={value}>{children}</TeamDetailContext.Provider>;
};
export const useTeamDetailContext = () => {
  const context = useContext(TeamDetailContext);
  if (!context) throw new Error('TeamDetailContext must be used within TeamDetailProvider');
  return context;
};
export default useTeamDetailContext;
