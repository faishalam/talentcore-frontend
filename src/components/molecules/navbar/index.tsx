'use client';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutAccountIcon from '@mui/icons-material/Logout';
import UserAccountIcon from '@mui/icons-material/AccountCircle';
import { TProps } from './types';
// import SearchIcon from '@mui/icons-material/Search';
import DropdownButton from '@/components/atoms/dropdown-button';
import ModalUserProfile from '@/components/molecules/modal-profile';
import useLogoutUser from '@/services/auth/useLogout';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { toast } from 'sonner';
import ModalChangePassword from '@/components/molecules/modal-change-password';
import { Avatar, CircularProgress, Skeleton } from '@mui/material';
import ModalUpdateProfile from '../modal-update-profile';
import { useQueryClient } from '@tanstack/react-query';
import useGlobalContext from '@/app/(private)/hooks';
import NotificationDropdown from '../notification';

const Navbar: React.FC<TProps> = ({ showRightMenu = true }) => {
  const {
    dataProfile,
    openModalProfile,
    setOpenModalProfile,
    openModalChangePassword,
    isLoadingDataProfile,
    openModalUpdateProfile,
  } = useGlobalContext();
  const router = useRouter();
  const queryClient = useQueryClient();
  const refreshToken = Cookies.get('refreshToken') as string;

  const { mutate: mutateLogout, isPending: isLoadingLogout } = useLogoutUser({
    onSuccess: () => {
      queryClient.clear();
      const keepKeys = ['rememberMe', 'savedEmail', 'savedPassword'];
      Object.keys(localStorage).forEach((key) => {
        if (!keepKeys.includes(key)) localStorage.removeItem(key);
      });
      router.push('/login');
      Cookies.remove('accessToken');
      Cookies.remove('refreshToken');
      sessionStorage.removeItem('template-variables');
      toast.success('Logout Success');
    },
    onError: (error) => {
      toast.error(error as string);
    },
  });

  const handleLogout = (refreshToken: string) => {
    mutateLogout(refreshToken);
  };

  return (
    <nav className="flex items-center justify-between px-8 py-3 shrink-0 h-[55px] bg-[#f9fafb]">
      {showRightMenu && (
        <div className="w-full flex justify-between items-center gap-4">
          <div className="text-xs text-gray-700">
            <p className="">
              {new Intl.DateTimeFormat('id-ID', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                timeZone: 'Asia/Jakarta',
              }).format(new Date())}
            </p>
          </div>
          <div className="flex justify-end items-center gap-4 flex-1">
            {/* <CInput
              className="max-w-sm w-full"
              type="text"
              placeholder="Search"
              icon={<SearchIcon className="text-black" />}
            /> */}
            <NotificationDropdown />
            {isLoadingDataProfile ? (
              <ProfileDropdownSkeleton />
            ) : (
              <div className="pl-2 border-l border-l-gray-200 shrink-0">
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
                      onClick={() => {
                        if (isLoadingLogout) return;
                        handleLogout(refreshToken);
                      }}
                      className={`
    flex text-sm items-center w-[150px]
    ${isLoadingLogout ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:bg-gray-100'}
  `}
                    >
                      {isLoadingLogout ? <CircularProgress size={14} /> : <LogoutAccountIcon />}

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
            )}
          </div>
        </div>
      )}
      {openModalProfile && <ModalUserProfile />}
      {openModalUpdateProfile && <ModalUpdateProfile />}
      {openModalChangePassword && <ModalChangePassword />}
    </nav>
  );
};

function ProfileDropdownSkeleton() {
  return (
    <div className="pl-4 border-l border-l-gray-200 shrink-0 flex items-center">
      {/* Avatar */}
      <Skeleton variant="circular" width={30} height={30} />

      {/* Name + Role */}
      <div className="grid text-sm justify-items-start ml-2">
        <Skeleton variant="text" width={80} height={18} />
        <Skeleton variant="text" width={50} height={14} />
      </div>
    </div>
  );
}

export default Navbar;
