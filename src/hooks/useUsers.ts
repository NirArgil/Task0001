import { useState, useEffect } from 'react';
import { ApiState, User } from '../types';
import { fetchUsers } from '../api/users';

// Hook for fetching and managing the list of users.
export const useUsers = (): ApiState<User[]> => {
  const [state, setState] = useState<ApiState<User[]>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const users = await fetchUsers();
        setState({ data: users, loading: false, error: null });
      } catch (e) {
        setState({ data: null, loading: false, error: (e as Error).message });
      }
    };
    
    loadUsers();
  }, []);

  return state;
};
