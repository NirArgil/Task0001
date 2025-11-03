import { useState, useEffect, useCallback } from 'react';
import { useSessionState } from './useSessionState';
import { FILTER_STORAGE_KEY } from '../config';

// Hook for managing the "Hide completed" filter state with persistence.
export const useTodoFilter = (selectedUserId: number | null) => {
  const [initialFilter, setPersistentFilter] = useSessionState<boolean>(
    FILTER_STORAGE_KEY,
    false
  );

  const [filterState, setFilterState] = useState<boolean>(initialFilter);

  // 1: Reset filter when a new user is selected
  useEffect(() => {
    // If user changes, reset filter to false and clear persistence
    setFilterState(false);
    setPersistentFilter(false);
  }, [selectedUserId]);

  //  2: Update persistence when filter state changes
  const setFilterAndPersist = useCallback((checked: boolean) => {
    setFilterState(checked);
    setPersistentFilter(checked);
  }, [setPersistentFilter]);


  return { filterState, setFilterState: setFilterAndPersist };
};