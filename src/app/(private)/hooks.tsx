'use client';

import useProfile from '@/services/auth/useProfile';
import { createContext, useContext, useEffect, useState } from 'react';

type FormMode = 'create' | 'update' | 'view' | '';

const useGlobal = () => {
  const [talentFormMode, setTalentFormMode] = useState<FormMode>('');
  const [gameFormMode, setGameFormMode] = useState<FormMode>('');
  const [teamFormMode, setTeamFormMode] = useState<FormMode>('');
  const [matchFormMode, setMatchFormMode] = useState<FormMode>('');
  const [newsFormMode, setNewsFormMode] = useState<FormMode>('');
  const [sponsorFormMode, setSponsorFormMode] = useState<FormMode>('');
  const [faqFormMode, setFaqFormMode] = useState<FormMode>('');
  const [userFormMode, setUserFormMode] = useState<FormMode>('');
  const [officeFormMode, setOfficeFormMode] = useState<FormMode>('');

  const { data: dataProfile, isPending: isLoadingDataProfile } = useProfile();

  const persistFormMode = (key: string, mode: FormMode) => {
    if (!['create', 'update', 'view'].includes(mode)) return;
    localStorage.setItem(key, mode);
  };

  const setTalentMode = (mode: FormMode) => {
    setTalentFormMode(mode);
    persistFormMode('talent-form-mode', mode);
  };

  const setGameMode = (mode: FormMode) => {
    setGameFormMode(mode);
    persistFormMode('game-form-mode', mode);
  };

  const setTeamMode = (mode: FormMode) => {
    setTeamFormMode(mode);
    persistFormMode('team-form-mode', mode);
  };

  const setMatchMode = (mode: FormMode) => {
    setMatchFormMode(mode);
    persistFormMode('match-form-mode', mode);
  };

  const setNewsMode = (mode: FormMode) => {
    setNewsFormMode(mode);
    persistFormMode('news-form-mode', mode);
  };

  const setSponsorMode = (mode: FormMode) => {
    setSponsorFormMode(mode);
    persistFormMode('sponsor-form-mode', mode);
  };

  const setFaqMode = (mode: FormMode) => {
    setFaqFormMode(mode);
    persistFormMode('faq-form-mode', mode);
  };

  const setUserMode = (mode: FormMode) => {
    setUserFormMode(mode);
    persistFormMode('user-form-mode', mode);
  };

  const setOfficeMode = (mode: FormMode) => {
    setOfficeFormMode(mode);
    persistFormMode('office-form-mode', mode);
  };

  useEffect(() => {
    const user = localStorage.getItem('talent-form-mode') as FormMode;
    /* eslint-disable react-hooks/set-state-in-effect */
    if (user) setTalentFormMode(user);

    const game = localStorage.getItem('game-form-mode') as FormMode;
    if (game) setGameFormMode(game);

    const team = localStorage.getItem('team-form-mode') as FormMode;
    if (team) setTeamFormMode(team);

    const match = localStorage.getItem('match-form-mode') as FormMode;
    if (match) setMatchFormMode(match);

    const news = localStorage.getItem('news-form-mode') as FormMode;
    if (news) setNewsFormMode(news);

    const sponsor = localStorage.getItem('sponsor-form-mode') as FormMode;
    if (sponsor) setSponsorFormMode(sponsor);

    const faq = localStorage.getItem('faq-form-mode') as FormMode;
    if (faq) setFaqFormMode(faq);

    const userMode = localStorage.getItem('user-form-mode') as FormMode;
    if (userMode) setUserFormMode(userMode);

    const officeMode = localStorage.getItem('office-form-mode') as FormMode;
    if (officeMode) setOfficeFormMode(officeMode);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  return {
    talentFormMode,
    gameFormMode,
    teamFormMode,
    matchFormMode,
    newsFormMode,
    dataProfile,
    isLoadingDataProfile,
    setTalentFormMode,
    setTalentMode,
    setGameFormMode,
    setGameMode,
    setTeamFormMode,
    setTeamMode,
    setMatchFormMode,
    setMatchMode,
    setNewsFormMode,
    setNewsMode,
    sponsorFormMode,
    setSponsorFormMode,
    setSponsorMode,
    faqFormMode,
    setFaqFormMode,
    setFaqMode,
    userFormMode,
    setUserFormMode,
    setUserMode,
    officeFormMode,
    setOfficeFormMode,
    setOfficeMode,
  };
};

const GlobalContext = createContext<ReturnType<typeof useGlobal> | undefined>(undefined);

export const GlobalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useGlobal();
  return <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>;
};

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (context === undefined) {
    throw new Error('GlobalContext must be used within GlobalProvider');
  }
  return context;
};

export default useGlobalContext;
