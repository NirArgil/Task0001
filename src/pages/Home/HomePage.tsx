import React from 'react';
import UserList from '../../components/User/UserList';
import TodoList from '../../components/Todo/Todo'; 
import ErrorState from '../../components/common/ErrorState';
import { useUserContext } from '../../context/UserContext';
import { styles } from '../../styles/index';

const HomePage: React.FC = () => {
  const { usersState } = useUserContext();

  if (usersState.error) {
    return <ErrorState message={usersState.error} />;
  }

  // Responsive design simulation
  const isMobile = window.innerWidth < 768;
  const layoutStyle = isMobile ? styles.mainLayout : {...styles.mainLayout, ...styles.desktopLayout};

  return (
    <div style={layoutStyle}>
      <UserList />
      <TodoList />
    </div>
  );
};

export default HomePage;
