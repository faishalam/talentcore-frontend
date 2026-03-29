'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import LogoutAccountIcon from '@mui/icons-material/Logout';
import UserAccountIcon from '@mui/icons-material/AccountCircle';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SensorDoorIcon from '@mui/icons-material/SensorDoor';
import HandshakeIcon from '@mui/icons-material/Handshake';
import StorefrontIcon from '@mui/icons-material/Storefront';
import { useMemo, useState, useEffect } from 'react';
import DescriptionIcon from '@mui/icons-material/Description';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupIcon from '@mui/icons-material/Group';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Cookies from 'js-cookie';
import useLogoutUser from '@/services/auth/useLogout';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import useGlobalContext from '@/app/(private)/hooks';
import Link from 'next/link';
import { Avatar, CircularProgress } from '@mui/material';
import NotificationDropdown from '../notification';
import DropdownButton from '@/components/atoms/dropdown-button';

const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const step = searchParams.get('step');
  const router = useRouter();
  const [isMobileMenuOpenState, setIsMobileMenuOpen] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState(pathname);
  const [isMinimizedPreference, setIsMinimizedPreference] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    const savedState = localStorage.getItem('sidebarMinimized');
    if (savedState === null) {
      return false;
    }

    try {
      return JSON.parse(savedState) as boolean;
    } catch {
      return false;
    }
  });
  const queryClient = useQueryClient();
  const {
    dataProfile,
    isLoadingDataProfile,
    setOpenModalProfile,
    setContractMode,
    setMerchantMode,
    setUserMode,
  } = useGlobalContext();

  const { mutate, isPending: isLoadingLogout } = useLogoutUser({
    onSuccess: () => {
      router.push('/login');
      const keepKeys = ['rememberMe', 'savedEmail', 'savedPassword'];
      Object.keys(localStorage).forEach((key) => {
        if (!keepKeys.includes(key)) localStorage.removeItem(key);
      });
      queryClient.clear();
      Cookies.remove('accessToken');
      Cookies.remove('refreshToken');
      sessionStorage.removeItem('template-variables');
      toast.success('Logout Success');
    },
    onError: (error) => {
      toast.error(error as string);
    },
  });
  const refreshToken = Cookies.get('refreshToken');

  const isHidden = useMemo(() => {
    return pathname.includes('/messages');
  }, [pathname]);

  const isForceMinimized = pathname === '/template-management/new' || step?.includes('content');
  const isMinimized = isForceMinimized || isMinimizedPreference;
  const isMobileMenuOpen = isMobileMenuOpenState && mobileMenuPath === pathname;

  const handleToggleMobileMenu = () => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
      return;
    }

    setMobileMenuPath(pathname);
    setIsMobileMenuOpen(true);
  };

  // Save minimized state to localStorage
  useEffect(() => {
    localStorage.setItem('sidebarMinimized', JSON.stringify(isMinimizedPreference));
  }, [isMinimizedPreference]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleLogout = (refreshToken: string) => {
    mutate(refreshToken);
  };

  if (isHidden) return null;

  const handleHideAndShowMenu = () => {
    const accessFeatures = dataProfile?.merchant_features ?? [];
    const userRole = dataProfile?.role ?? '';

    const isFeatureEnabled = (code: string) => {
      if (userRole === 'super_admin') {
        return true;
      }
      return accessFeatures.some(
        (f) => f.feature_code.toLowerCase() === code.toLowerCase() && f.is_enabled,
      );
    };

    return (
      <>
        <MenuItems
          Icon={DashboardIcon}
          title="Dashboard"
          selected={pathname.startsWith('/dashboard')}
          href="/dashboard"
          isMinimized={isMinimized}
          isShow={true}
        />

        <MenuItems
          Icon={DescriptionIcon}
          title="Contract Management"
          selected={pathname.startsWith('/contract-management')}
          href="/contract-management"
          isMinimized={isMinimized}
          isShow={isFeatureEnabled('contract_management')}
        />
        <div
          className={`
    overflow-hidden transition-all duration-100
    ${pathname.startsWith('/contract-management') && !isMinimized && isFeatureEnabled('contract_management') ? 'max-h-[200px]' : 'max-h-0'}
  `}
        >
          <div
            className={`
      transform transition-all
      ${
        pathname.startsWith('/contract-management') &&
        !isMinimized &&
        isFeatureEnabled('contract_management')
          ? 'translate-y-0'
          : '-translate-y-4'
      }
    `}
          >
            <SubMenuItems
              title="Daftar Kontrak"
              selected={
                pathname.startsWith('/contract-management') &&
                pathname !== '/contract-management/import' &&
                pathname !== '/contract-management/analytics' &&
                !pathname.startsWith('/contract-management/new')
              }
              href="/contract-management"
              isMinimized={isMinimized}
              onClick={() => {
                setContractMode('');
              }}
            />

            {dataProfile?.role === 'contract_editor' && (
              <SubMenuItems
                title="Kontrak Baru"
                selected={pathname === '/contract-management/new'}
                href="/contract-management/new?step=metadata"
                isMinimized={isMinimized}
                onClick={() => {
                  setContractMode('');
                  localStorage.removeItem('create-contract-form');
                  localStorage.removeItem('documentId');
                  setContractMode('create');
                }}
              />
            )}

            {/* <SubMenuItems
              title="Unggah Kontrak"
              selected={pathname === '/contract-management/import'}
              href="/contract-management/import?step=sumber"
              isMinimized={isMinimized}
              onClick={() => {}}
            />

            <SubMenuItems
              title="Analisa"
              selected={pathname === '/contract-management/analytics'}
              href="/contract-management/analytics"
              isMinimized={isMinimized}
            /> */}
          </div>
        </div>
        {dataProfile?.role === 'super_admin' && (
          <MenuItems
            Icon={StorefrontIcon}
            title="Merchant Management"
            selected={pathname.startsWith('/merchant-management')}
            href="/merchant-management"
            isMinimized={isMinimized}
            isShow={isFeatureEnabled('merchant_management')}
          />
        )}
        <div
          className={`
    overflow-hidden transition-all duration-100
    ${pathname.startsWith('/merchant-management') && !isMinimized && isFeatureEnabled('merchant_management') ? 'max-h-[200px]' : 'max-h-0'}
  `}
        >
          <div
            className={`
      transform transition-all
      ${
        pathname.startsWith('/merchant-management') &&
        !isMinimized &&
        isFeatureEnabled('merchant_management')
          ? 'translate-y-0'
          : '-translate-y-4'
      }
    `}
          >
            <SubMenuItems
              title="Daftar Merchant"
              selected={
                pathname.startsWith('/merchant-management') &&
                !pathname.startsWith('/merchant-management/new')
              }
              href="/merchant-management"
              isMinimized={isMinimized}
              onClick={() => setMerchantMode('view')}
            />

            <SubMenuItems
              title="Tambah Merchant"
              selected={pathname.startsWith('/merchant-management/new')}
              href="/merchant-management/new?step=general-info"
              isMinimized={isMinimized}
              onClick={() => {
                setMerchantMode('create');
                localStorage.removeItem('create-merchant-form');
              }}
            />
          </div>
        </div>
        {dataProfile?.role === 'merchant_admin' && (
          <MenuItems
            Icon={HandshakeIcon}
            title="Partner Management"
            selected={pathname.startsWith('/partner-management')}
            href="/partner-management"
            isMinimized={isMinimized}
          />
        )}

        <MenuItems
          Icon={SensorDoorIcon}
          title="Template Management"
          selected={pathname.startsWith('/template-management')}
          href="/template-management"
          isMinimized={isMinimized}
          isShow={isFeatureEnabled('template_management')}
        />
        {/* <MenuItems
          Icon={DescriptionIcon}
          title="e-Sign & e-stamp Quota"
          selected={pathname.startsWith('/e-sign')}
          href="/e-sign"
          isMinimized={isMinimized}
          isShow={isFeatureEnabled('esignature')}
        /> */}

        {(dataProfile?.role === 'super_admin' || dataProfile?.role === 'merchant_admin') && (
          <>
            <MenuItems
              Icon={GroupIcon}
              title="User Management"
              selected={pathname.startsWith('/user-management')}
              href="/user-management"
              isMinimized={isMinimized}
              isShow={isFeatureEnabled('user_management')}
            />

            <div
              className={`
    overflow-hidden transition-all duration-100
    ${pathname.startsWith('/user-management') && !isMinimized && isFeatureEnabled('user_management') ? 'max-h-[200px]' : 'max-h-0'}
  `}
            >
              <div
                className={`
      transform transition-all
      ${
        pathname.startsWith('/user-management') &&
        !isMinimized &&
        isFeatureEnabled('user_management')
          ? 'translate-y-0'
          : '-translate-y-4'
      }
    `}
              >
                <SubMenuItems
                  title="Daftar Pengguna"
                  selected={
                    pathname.startsWith('/user-management') &&
                    !pathname.startsWith('/user-management/new')
                  }
                  href="/user-management"
                  isMinimized={isMinimized}
                  onClick={() => setUserMode('view')}
                />

                <SubMenuItems
                  title="Pengguna Baru"
                  selected={pathname.startsWith('/user-management/new')}
                  href="/user-management/new?step=general-info"
                  isMinimized={isMinimized}
                  onClick={() => {
                    setUserMode('create');
                    localStorage.removeItem('create-user-form');
                  }}
                />
              </div>
            </div>
          </>
        )}

        {/* <MenuItems
          Icon={PieChartIcon}
          title="Reports & Analytics"
          selected={pathname.startsWith('/helpdesk')}
          href="/helpdesk"
          isMinimized={isMinimized}
          isShow={isFeatureEnabled('analytics')}
        /> */}
        {/* <MenuItems
          Icon={AccessibilityIcon}
          title="Master Management"
          selected={pathname.startsWith('/master-management')}
          href="/master-management/role"
          isMinimized={isMinimized}
          isShow={isFeatureEnabled('master_management')}
        />
        <div
          className={`
                overflow-hidden transition-all duration-100 
                ${
                  pathname.includes('/master-management') &&
                  !isMinimized &&
                  isFeatureEnabled('master_management')
                    ? 'max-h-[200px] '
                    : 'max-h-0 '
                }
              `}
        >
          <div
            className={`
                  transform transition-all  
                  ${
                    pathname.includes('/master-management') &&
                    !isMinimized &&
                    isFeatureEnabled('master_management')
                      ? 'translate-y-0'
                      : '-translate-y-4'
                  }
                `}
          >
            <SubMenuItems
              title="Role Management"
              selected={pathname.includes('/master-management/role')}
              href="/master-management/role"
              isMinimized={isMinimized}
            />
            <SubMenuItems
              title="Permission Management"
              selected={pathname.includes('/master-management/permission')}
              href="/master-management/permission"
              isMinimized={isMinimized}
            />
          </div>
        </div> */}
      </>
    );
  };

  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b z-40 flex items-center justify-between px-4">
        <div className="flex gap-2 items-center">
          <div className="flex gap-4 justify-center items-center w-6 h-6 border bg-[#2784c7] rounded-md">
            <DescriptionIcon sx={{ color: 'white', fontSize: '0.8rem' }} />
          </div>
          <p className="text-[#2784c7] font-bold hidden sm:block">eContract</p>
        </div>
        <div className="flex flex-row gap-4">
          <div className="flex justify-end items-center gap-4 flex-1">
            {/* <CInput
              className="max-w-sm w-full"
              type="text"
              placeholder="Search"
              icon={<SearchIcon className="text-black" />}
            /> */}
            <NotificationDropdown />
            <div className="border-l border-l-gray-200 shrink-0">
              <DropdownButton
                className="text-black"
                menuItems={[
                  <div
                    key="profile"
                    onClick={() => {
                      setOpenModalProfile(true);
                    }}
                    className="flex items-center w-[150px] hover:bg-gray-100 cursor-pointer"
                  >
                    <UserAccountIcon />
                    <span className="ml-2 text-sm">Profile</span>
                  </div>,
                  <div
                    key="logout"
                    onClick={() => handleLogout(refreshToken as string)}
                    className={`flex items-center w-[150px] px-3 py-2 text-sm
        ${isLoadingLogout ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:bg-gray-100'}
      `}
                  >
                    {isLoadingLogout ? <CircularProgress size={16} /> : <LogoutAccountIcon />}

                    <span className="ml-2">{isLoadingLogout ? 'Logging out...' : 'Logout'}</span>
                  </div>,
                ]}
              >
                <Avatar
                  src={dataProfile?.photo || undefined}
                  alt="User Avatar"
                  sx={{
                    width: 35,
                    height: 35,
                    bgcolor: '#e5e7eb',
                  }}
                >
                  {!dataProfile?.photo && (
                    <AccountCircleIcon sx={{ fontSize: 56, color: '#9ca3af' }} />
                  )}
                </Avatar>
                <div className="grid text-sm justify-items-start text-gray-700">
                  <div className="font-bold text-xs">
                    {dataProfile?.first_name} {dataProfile?.last_name}
                  </div>
                  <small className="text-gray-500 text-xs">
                    {dataProfile?.role
                      ? dataProfile.role
                          .split('_')
                          .map((word) => word[0].toUpperCase() + word.slice(1))
                          .join(' ')
                      : ''}
                  </small>
                </div>
              </DropdownButton>
            </div>
          </div>

          <button
            onClick={handleToggleMobileMenu}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            aria-label="Toggle menu"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-40 transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div
        className={`
          fixed lg:static top-0 left-0 bg-white border-r h-screen flex flex-col justify-between z-50
          transition-all duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
          ${isLoadingDataProfile ? 'lg:w-0 lg:opacity-0 lg:overflow-hidden lg:border-r-0' : isMinimized ? 'lg:w-[70px]' : 'lg:w-[220px]'}
          w-[280px] sm:w-[300px]
        `}
      >
        <div
          className={`h-[55px] justify-between p-3 items-center flex gap-2 border-b sticky top-0 bg-white z-10 ${isMinimized ? 'lg:justify-center' : ''}`}
        >
          <div className={`flex gap-2 items-center ${isMinimized ? 'lg:hidden' : ''}`}>
            <div className="flex gap-4 justify-center items-center w-6 h-6 border bg-[#2784c7] rounded-md">
              <DescriptionIcon sx={{ color: 'white', fontSize: '0.8rem' }} />
            </div>
            <p className="text-[#2784c7] font-bold">eContract</p>
          </div>

          {/* Logo only for minimized state on desktop */}
          <div
            className={`gap-4 justify-start items-center w-6 h-6 border bg-[#2784c7] rounded-md ${isMinimized ? 'hidden lg:flex' : 'hidden'}`}
          >
            <DescriptionIcon sx={{ color: 'white', fontSize: '0.8rem' }} />
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="lg:hidden p-1 hover:bg-gray-100 rounded-md transition-colors"
            aria-label="Close menu"
          >
            <CloseIcon fontSize="small" />
          </button>
        </div>

        {/* Minimize button - only on desktop */}
        <button
          onClick={() => setIsMinimizedPreference(!isMinimizedPreference)}
          className="hidden lg:flex absolute -right-3 top-20 bg-white border rounded-full p-1 hover:bg-gray-100 transition-colors shadow-md z-20"
          aria-label={isMinimized ? 'Expand sidebar' : 'Minimize sidebar'}
        >
          {isMinimized ? (
            <ChevronRightIcon fontSize="small" className="text-blue-500 cursor-pointer" />
          ) : (
            <ChevronLeftIcon fontSize="small" className="text-blue-500 cursor-pointer" />
          )}
        </button>

        <div className="flex-1 overflow-hidden">
          <div className="py-1 overflow-hidden overflow-x-hidden">{handleHideAndShowMenu()}</div>
        </div>

        <button
          type="button"
          disabled={isLoadingLogout}
          onClick={() => handleLogout(refreshToken ?? '')}
          title={isMinimized ? 'Logout' : ''}
          className={`
    border-t w-full p-3 flex items-center gap-2 text-black border-gray-200 shrink-0
    transition-colors
    ${isMinimized ? 'lg:justify-center' : ''}
    ${isLoadingLogout ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:bg-gray-50'}
  `}
        >
          {isLoadingLogout ? <CircularProgress size={16} /> : <LogoutIcon />}

          <small className={`font-medium ${isMinimized ? 'lg:hidden' : ''}`}>
            {isLoadingLogout ? 'Logging out...' : 'Logout'}
          </small>
        </button>
      </div>

      <div className="lg:hidden h-14" />
    </>
  );
};

export default Sidebar;

type TMenuItemProps = {
  selected: boolean;
  title: string;
  Icon: React.ElementType;
  href?: string;
  isMinimized?: boolean;
  isShow?: boolean;
};

const MenuItems: React.FC<TMenuItemProps> = ({
  selected,
  title,
  Icon,
  href,
  isMinimized,
  isShow = true,
}) => {
  if (!isShow) return null;

  return (
    <Link href={href ?? ''} prefetch>
      <div
        className={`
          flex hover:bg-blue-50 p-3 mx-1 rounded-lg gap-3 text-sm items-center cursor-pointer transition-all duration-200
          ${selected ? 'bg-blue-50' : ''}
          ${isMinimized ? 'lg:justify-center lg:mx-2' : ''}
        `}
        title={isMinimized ? title : ''}
      >
        <Icon
          sx={{
            color: selected ? '#2784c7' : 'black',
            fontSize: '1.25rem',
            '&:hover': {
              color: '#2784c7',
            },
          }}
          className="text-black"
        />
        <small
          className={`font-medium ${selected ? 'text-blue-500' : 'text-black'} ${isMinimized ? 'lg:hidden' : ''}`}
        >
          {title}
        </small>
      </div>
    </Link>
  );
};

type TSubMenuProps = {
  selected?: boolean;
  title?: string;
  hide?: boolean;
  href?: string;
  Icon?: React.FC<{ fill?: boolean }>;
  isMinimized?: boolean;
  onClick?: () => void;
};
const SubMenuItems: React.FC<TSubMenuProps> = ({
  selected,
  title,
  hide,
  href,
  Icon,
  isMinimized,
  onClick,
}) => {
  return (
    <Link href={href ? href : ''} prefetch onClick={onClick}>
      <div
        className={`
          flex hover:bg-blue-50 p-3 mx-1 rounded-lg gap-3 text-sm items-center cursor-pointer transition-all duration-200
          ${selected ? 'bg-blue-50' : ''}
          ${isMinimized ? 'hidden' : ''}
          ${hide ? 'hidden' : ''}
        `}
        title={isMinimized ? title : ''}
      >
        {Icon && <Icon fill={selected} />}
        <small
          className={`font-medium pl-8 ${selected ? 'text-blue-500' : 'text-black'} ${isMinimized ? 'lg:hidden' : ''}`}
        >
          {title}
        </small>
      </div>
    </Link>
  );
};
