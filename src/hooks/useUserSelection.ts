import { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSessionState } from './useSessionState';
import { User } from '../types';
import { ROUTES } from '../config/routes';
import { USER_ID_STORAGE_KEY } from '../config';

// Hook for managing the selected user ID and URL synchronization.
export const useUserSelection = (users: User[] | null) => {
  const navigate = useNavigate();
  const params = useParams();
  const urlUserId = params.userId ? parseInt(params.userId, 10) : null;

  const [sessionUserId, setSessionUserId] = useSessionState<number | null>(
    USER_ID_STORAGE_KEY,
    null
  );

  const [selectedUserId, setSelectedUserId] = useState<number | null>(() => {
    if (urlUserId) return urlUserId;
    if (sessionUserId) return sessionUserId;
    return null;
  });

  const selectedUser = useMemo(() => {
    if (!users || !selectedUserId) {
      return undefined;
    }
    return users.find(u => u.id === selectedUserId);
  }, [users, selectedUserId]);


  useEffect(() => {
    const isUserValid = users && selectedUserId && users.some(u => u.id === selectedUserId);

    if (selectedUserId && isUserValid) {
      if (selectedUserId !== urlUserId) {
        navigate(ROUTES.USER_TODOS.replace(':userId', selectedUserId.toString()), { replace: true });
      }

      if (selectedUserId !== sessionUserId) {
        setSessionUserId(selectedUserId);
      }

    } else {
      if (urlUserId !== null) {
        navigate(ROUTES.HOME, { replace: true });
      }
      if (sessionUserId !== null) {
        setSessionUserId(null);
      }
      setSelectedUserId(null);
    }

  }, [users, selectedUserId, urlUserId, navigate, sessionUserId, setSessionUserId]);

  const selectUser = useCallback((userId: number | null) => {
    // Allows selecting a user (number) or unselecting (null)
    setSelectedUserId(userId);
  }, []);

  return { selectedUserId, selectedUser, selectUser };
};
