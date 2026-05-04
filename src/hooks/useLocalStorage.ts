import { useState } from 'react';
import type { Board } from '../types';

export const useLocalStorage = (key: string, initialValue: Board): [Board, (value: Board) => void] => {
  const [storedValue, setStoredValue] = useState<Board>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  const setValue = (value: Board) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  };

  return [storedValue, setValue];
};
