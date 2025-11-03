import React, { useMemo } from 'react';
import TodoItem from './TodoItem';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';
import { useUserContext } from '../../context/UserContext';
import { styles } from '../../styles/index';

const TodoList: React.FC = () => {
  const { selectedUserId, todosState, filterState, setFilterState, usersState } = useUserContext();

  const { data: todos, loading, error } = todosState;
  const currentUser = usersState.data?.find(u => u.id === selectedUserId);

  // Filter Logic
  const filteredTodos = useMemo(() => {
    if (!todos) return null;
    return filterState
      ? todos.filter(todo => !todo.completed)
      : todos;
  }, [todos, filterState]);

  if (selectedUserId === null) {
    return <div style={{...styles.todoView, ...styles.stateMessage, gridColumn: 'span 2'}}>
        אנא בחר משתמש כדי לראות את המטלות שלו.
    </div>;
  }

  return (
    <div style={styles.todoView}>
      <h2 style={{ fontSize: '2rem', color: '#2c3e50', marginBottom: '15px' }}>
        מטלות עבור {currentUser?.name || `משתמש ID ${selectedUserId}`}
      </h2>

      <div style={styles.filterContainer}>
        <input
          type="checkbox"
          id="hideCompleted"
          checked={filterState}
          onChange={(e) => setFilterState(e.target.checked)}
          style={styles.checkbox}
        />
        <label htmlFor="hideCompleted">הסתר מטלות שהושלמו</label>
      </div>

      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {filteredTodos && filteredTodos.length > 0 ? (
        <div>
          {filteredTodos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      ) : (
        !loading && <div style={styles.stateMessage}>
          {filterState
            ? 'כל המטלות שנותרו הושלמו.'
            : 'לא נמצאו מטלות עבור משתמש זה.'
          }
        </div>
      )}
    </div>
  );
};

export default TodoList;
