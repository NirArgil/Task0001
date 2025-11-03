import React, { createContext, useContext, useMemo } from 'react';
import { ApiState, User, Todo } from '../types'
import { useUsers } from '../hooks/useUsers';
import { useUserSelection } from '../hooks/useUserSelection';
import { useTodos } from '../hooks/useTodos';
import ErrorState from '../components/common/ErrorState';
import { useTodoFilter } from '../hooks/useTodoFIlter';

interface UserContextType {
  selectedUserId: number | null;
  setSelectedUserId: (userId: number | null) => void;
  usersState: ApiState<User[]>;
  filterState: boolean;
  setFilterState: (checked: boolean) => void;
  todosState: ApiState<Todo[]>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Custom hook to access the User Context.
export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUserContext must be used within a UserProvider');
  }
  return context;
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const usersState = useUsers();
  const { selectedUserId, selectUser } = useUserSelection(usersState.data);
  const { filterState, setFilterState } = useTodoFilter(selectedUserId);
  const todosState = useTodos(selectedUserId);

  const contextValue = useMemo(() => ({
    selectedUserId,
    setSelectedUserId: selectUser,
    usersState,
    filterState,
    setFilterState,
    todosState,
  }), [selectedUserId, selectUser, usersState, filterState, setFilterState, todosState]);

  // Handle global user fetch error before rendering children
  if (usersState.error) {
    return <ErrorState message={usersState.error} />;
  }

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};
