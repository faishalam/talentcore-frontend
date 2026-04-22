import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { io } from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL ?? '';

const useMatchSocket = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!SOCKET_URL) return;

    const socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
    });

    socket.on('matchesUpdated', (data) => {
      queryClient.invalidateQueries({ queryKey: ['useMatchList'] });
      queryClient.invalidateQueries({ queryKey: ['useMatchStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useLandingMatches'] });
    });

    return () => {
      socket.disconnect();
    };
  }, [queryClient]);
};

export default useMatchSocket;
