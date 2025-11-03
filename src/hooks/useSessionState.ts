import { useState, useCallback } from 'react';

// Custom hook to manage state persistence using Session Storage.
export const useSessionState = <T,>(key: string, defaultValue: T): [T, (value: T) => void] => {
  const [state, setState] = useState<T>(() => {
    try {
      const storedValue = sessionStorage.getItem(key);
      if (storedValue) {
        return JSON.parse(storedValue) as T;
      }
      return defaultValue;
    } catch (error) {
      console.error('Error reading sessionStorage:', error);
      return defaultValue;
    }
  });

  const setPersistentState = useCallback((value: T) => {
    setState(value);
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error writing to sessionStorage:', error);
    }
  }, [key]);

  return [state, setPersistentState];
};
