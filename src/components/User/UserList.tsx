import React from 'react';
import UserCard from './UserCard';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';
import { useUserContext } from '../../context/UserContext';
import { styles } from '../../styles/index'; 

const UserList: React.FC = () => {
  const { selectedUserId, setSelectedUserId, usersState } = useUserContext();

  const { data: users, loading, error } = usersState;

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!users || users.length === 0) return <div style={styles.stateMessage}>לא נמצאו משתמשים.</div>;

  return (
    <div style={styles.userList}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '10px', color: '#3498db' }}>משתמשים</h2>
      {users.map(user => (
        <UserCard
          key={user.id}
          user={user}
          onSelect={setSelectedUserId}
          isActive={user.id === selectedUserId}
        />
      ))}
    </div>
  );
};

export default UserList;
