'use client';
import { createContext, useContext } from 'react';
import usePublicOfficeList from '@/services/offices/usePublicOfficeList';
import { TOfficeList } from '@/services/offices/types';

const MOCK_OFFICES: TOfficeList[] = [
  {
    id: '1',
    name: 'TalentCore Head Office',
    address: 'Jl. Jendral Sudirman Kav. 52-53',
    city: 'Jakarta Selatan',
    lat: -6.2341,
    lng: 106.8196,
    is_head_office: true,
    is_future_plan: false,
    is_active: true,
    created_at: '',
    updated_at: '',
  },
  {
    id: '2',
    name: 'TalentCore Surabaya',
    address: 'Jl. Raya Darmo No. 68',
    city: 'Surabaya',
    lat: -7.2575,
    lng: 112.7524,
    is_head_office: false,
    is_future_plan: false,
    is_active: true,
    created_at: '',
    updated_at: '',
  },
  {
    id: '3',
    name: 'TalentCore Bandung',
    address: 'Jl. Asia Afrika No. 8',
    city: 'Bandung',
    lat: -6.9175,
    lng: 107.6191,
    is_head_office: false,
    is_future_plan: true,
    is_active: false,
    created_at: '',
    updated_at: '',
  },
  {
    id: '4',
    name: 'TalentCore Bali',
    address: 'Jl. Sunset Road No. 99',
    city: 'Kuta, Bali',
    lat: -8.6749,
    lng: 115.1657,
    is_head_office: false,
    is_future_plan: true,
    is_active: false,
    created_at: '',
    updated_at: '',
  },
  {
    id: '5',
    name: 'TalentCore Medan',
    address: 'Jl. Gatot Subroto No. 333',
    city: 'Medan',
    lat: 3.5952,
    lng: 98.6722,
    is_head_office: false,
    is_future_plan: true,
    is_active: false,
    created_at: '',
    updated_at: '',
  },
];

const useOfficesPublic = () => {
  const { data: officeList, isPending: isLoadingOffices } = usePublicOfficeList();

  const source = officeList && officeList.length > 0 ? officeList : MOCK_OFFICES;
  const activeOffices = source.filter((o) => !o.is_future_plan);
  const futureOffices = source.filter((o) => o.is_future_plan);

  return {
    activeOffices,
    futureOffices,
    isLoadingOffices,
  };
};

const OfficesPublicContext = createContext<ReturnType<typeof useOfficesPublic> | undefined>(
  undefined,
);

export const OfficesPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useOfficesPublic();
  return <OfficesPublicContext.Provider value={value}>{children}</OfficesPublicContext.Provider>;
};

export const useOfficesPublicContext = () => {
  const context = useContext(OfficesPublicContext);
  if (context === undefined)
    throw new Error('OfficesPublicContext must be used within OfficesPublicProvider');
  return context;
};

export default useOfficesPublicContext;
