'use client';
import { useState, useRef, useEffect } from 'react';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import SaveAsIcon from '@mui/icons-material/SaveAs';
import NotificationIcon from '@mui/icons-material/Notifications';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Badge, IconButton, CircularProgress } from '@mui/material';
import useGlobalContext from '@/app/(private)/hooks';
import { useRouter } from 'next/navigation';
import { TNotification } from '@/services/notification/types';

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationListRef = useRef<HTMLDivElement>(null);

  const {
    dataProfile,
    mutateReadNotification,
    dataNotificationList,
    fetchNextPageNotification,
    hasNextPageNotification,
    isFetchingNextPageNotification,
    isLoadingDataNotificationList,
    isErrorNotificationList,
    setContractMode,
  } = useGlobalContext();

  const router = useRouter();

  // Get all notifications from paginated data
  const allNotifications =
    dataNotificationList?.pages?.flatMap((page) => page.data?.notifications) || [];
  const unreadCount = dataNotificationList?.pages?.[0]?.data?.unread_count || 0;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (
        !notificationListRef.current ||
        !hasNextPageNotification ||
        isFetchingNextPageNotification
      ) {
        return;
      }

      const { scrollTop, scrollHeight, clientHeight } = notificationListRef.current;

      // Load more when scrolled to bottom (with 50px threshold)
      if (scrollTop + clientHeight >= scrollHeight - 50) {
        fetchNextPageNotification();
      }
    };

    const listElement = notificationListRef.current;
    if (listElement && isOpen) {
      listElement.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (listElement) {
        listElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, [isOpen, hasNextPageNotification, isFetchingNextPageNotification, fetchNextPageNotification]);

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Baru saja';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;

    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getNotificationIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'contract_created':
      case 'created':
        return <SaveAsIcon className="text-blue-500" fontSize="small" />;
      case 'signature_requested':
      case 'signature':
        return <NotificationsActiveIcon className="text-yellow-500" fontSize="small" />;
      case 'approval_requested':
      case 'approval':
        return <NotificationsActiveIcon className="text-orange-500" fontSize="small" />;
      case 'urgent':
      case 'overdue':
        return <NotificationsActiveIcon className="text-red-500" fontSize="small" />;
      default:
        return <NotificationIcon className="text-gray-500" fontSize="small" />;
    }
  };

  const handleNotificationClick = (notification: TNotification) => {
    // Mark as read if unread
    if (!notification.is_read) {
      mutateReadNotification({
        user_id: dataProfile?.id as string,
        notification_ids: [notification.id],
      });
    }

    // Navigate to contract
    if (notification.contract_id) {
      setContractMode('view');
      router.push(`/contract-management/${notification.contract_id}?step=preview`);
    }

    setIsOpen(false);
  };

  // const handleMarkAllAsRead = () => {
  //   const unreadIds = allNotifications.filter(n => !n.is_read).map(n => n.id);

  //   if (unreadIds.length > 0) {
  //     mutateReadNotification({
  //       user_id: dataProfile?.id as string,
  //       notification_ids: unreadIds,
  //     });
  //   }
  // };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Notification Bell */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-[30px] h-[30px] bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors shrink-0"
      >
        <Badge badgeContent={unreadCount} color="error" max={99}>
          <NotificationIcon className="text-gray-700" style={{ fontSize: '1.3rem' }} />
        </Badge>
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div
          className="
    fixed md:absolute
    left-1/2 md:left-auto
    right-auto md:right-0
    -translate-x-1/2 md:translate-x-0
    mt-2
    w-[calc(100vw-2rem)] md:w-96
    bg-white rounded-lg shadow-xl border border-gray-200
    z-50 max-h-[600px] flex flex-col
  "
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-sm text-gray-900">Notifikasi</h3>
              {unreadCount > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                  {unreadCount}
                </span>
              )}
            </div>
            <IconButton size="small" onClick={() => setIsOpen(false)}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </div>

          {/* Mark All as Read */}
          {/* {allNotifications.length > 0 && unreadCount > 0 && (
            <div className="px-4 py-2 border-b border-gray-200 bg-blue-50">
              <button
                onClick={handleMarkAllAsRead}
                className="text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors"
              >
                Tandai semua sudah dibaca
              </button>
            </div>
          )} */}

          {/* Notification List */}
          <div
            ref={notificationListRef}
            className="overflow-y-auto flex-1"
            style={{ maxHeight: '450px' }}
          >
            {isLoadingDataNotificationList ? (
              <div className="flex flex-col items-center justify-center p-8">
                <CircularProgress size={40} />
                <p className="text-sm text-gray-500 mt-3">Loading notifications...</p>
              </div>
            ) : isErrorNotificationList ? (
              <div className="flex flex-col items-center justify-center p-8 text-gray-500">
                <NotificationIcon style={{ fontSize: '3rem' }} className="mb-2 text-red-300" />
                <p className="text-sm">Failed to load notifications</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-2 text-xs text-blue-600 hover:text-blue-800"
                >
                  Coba lagi
                </button>
              </div>
            ) : allNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 text-gray-500">
                <NotificationIcon style={{ fontSize: '3rem' }} className="mb-2 text-gray-300" />
                <p className="text-sm font-medium">Tidak ada notifikasi</p>
                <p className="text-xs text-gray-400 mt-1">Notifikasi Anda akan muncul di sini</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {allNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors relative ${
                      !notification.is_read ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1 bg-white p-2 rounded-full shadow-sm">
                        {getNotificationIcon(notification.type)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="font-medium text-xs text-gray-900 line-clamp-1">
                            {notification.title}
                          </h4>
                          {!notification.is_read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1.5" />
                          )}
                        </div>

                        <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                          {notification.message}
                        </p>

                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">
                            {formatTimeAgo(notification.created_at)}
                          </span>
                          {notification.is_read && (
                            <CheckCircleIcon
                              className="text-green-500"
                              style={{ fontSize: '0.75rem' }}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {isFetchingNextPageNotification && (
                  <div className="flex justify-center p-4">
                    <CircularProgress size={24} />
                  </div>
                )}

                {!hasNextPageNotification && allNotifications.length > 5 && (
                  <div className="text-center py-3 text-xs text-gray-400">
                    Tidak ada notifikasi lagi
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
