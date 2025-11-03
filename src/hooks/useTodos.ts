import { useState, useEffect } from 'react';
import { ApiState, Todo } from '../types';
import { fetchTodos } from '../api/todos';

// Hook for fetching and managing TODOs for the selected user.
export const useTodos = (selectedUserId: number | null): ApiState<Todo[]> => {
  const [state, setState] = useState<ApiState<Todo[]>>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (selectedUserId === null) {
      setState({ data: null, loading: false, error: null });
      return;
    }

    const loadTodos = async () => {
      setState(prev => ({ ...prev, loading: true, error: null }));
      try {
        const todos = await fetchTodos(selectedUserId);
        setState({ data: todos, loading: false, error: null });
      } catch (e) {
        setState({ data: null, loading: false, error: (e as Error).message });
      }
    };

    loadTodos();
  }, [selectedUserId]);

  return state;
};
