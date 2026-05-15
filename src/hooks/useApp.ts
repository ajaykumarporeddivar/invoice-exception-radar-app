'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for managing state in localStorage, with SSR-safe initialization.
 *
 * @param key The key to use for localStorage.
 * @param initialValue The initial value if no value is found in localStorage.
 * @returns A tuple containing the current value and a setter function.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const isMounted = useRef(false);

  // Initialize storedValue from localStorage only on the client-side
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        const item = window.localStorage.getItem(key);
        if (item) {
          setStoredValue(JSON.parse(item));
        }
      }
    } catch (error) {
      console.error('Error reading from localStorage:', error);
    } finally {
      isMounted.current = true;
    }
  }, [key]);

  // Update localStorage whenever storedValue changes (after initial mount)
  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    if (typeof window === 'undefined') {
      return; // Do nothing if not in a browser environment
    }

    setStoredValue((prev) => {
      const newValue = value instanceof Function ? value(prev) : value;
      try {
        if (isMounted.current) { // Only write if mounted to avoid SSR issues
          window.localStorage.setItem(key, JSON.stringify(newValue));
        }
      } catch (error) {
        console.error('Error writing to localStorage:', error);
      }
      return newValue;
    });
  }, [key]);

  return [storedValue, setValue];
}

/**
 * Custom hook for filtering a list of items based on search string and status.
 *
 * @param items The array of items to filter.
 * @param searchFields The keys of the item objects to search within.
 * @returns An object containing filtered items, search string, search setter, status, and status setter.
 */
export function useFilter<T extends Record<string, unknown>>(
  items: T[],
  searchFields: (keyof T)[]
): {
  filtered: T[];
  search: string;
  setSearch: (s: string) => void;
  status: string;
  setStatus: (s: string) => void;
} {
  const [search, setSearch] = useState<string>('');
  const [status, setStatus] = useState<string>('');

  const filtered = items.filter((item) => {
    // Status filter
    if (status && item.status !== status) {
      return false;
    }

    // Search filter
    if (search.trim() === '') {
      return true;
    }

    const lowerCaseSearch = search.toLowerCase();
    return searchFields.some((field) => {
      const value = item[field];
      return String(value).toLowerCase().includes(lowerCaseSearch);
    });
  });

  return { filtered, search, setSearch, status, setStatus };
}

/**
 * Custom hook for managing modal open/close state and an active item.
 *
 * @returns An object with isOpen, open, close, and activeItem.
 */
export function useModal<T = unknown>(): {
  isOpen: boolean;
  open: (item?: T) => void;
  close: () => void;
  activeItem: T | null;
} {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeItem, setActiveItem] = useState<T | null>(null);

  const open = useCallback((item?: T) => {
    setIsOpen(true);
    if (item) {
      setActiveItem(item);
    }
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setActiveItem(null);
  }, []);

  return { isOpen, open, close, activeItem };
}

/**
 * Custom hook for showing a demo toast notification that auto-hides.
 * Handles rapid calls by clearing previous timers.
 *
 * @returns An object with message, type, visible, and show function.
 */
export function useDemoToast(): {
  message: string;
  type: 'success' | 'error' | 'info';
  visible: boolean;
  show: (msg: string, type?: 'success' | 'error' | 'info') => void;
} {
  const [message, setMessage] = useState<string>('');
  const [type, setType] = useState<'success' | 'error' | 'info'>('info');
  const [visible, setVisible] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const show = useCallback((msg: string, toastType: 'success' | 'error' | 'info' = 'info') => {
    // Clear any existing timer to prevent premature hiding if a new toast is shown rapidly
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setMessage(msg);
    setType(toastType);
    setVisible(true);

    timerRef.current = setTimeout(() => {
      setVisible(false);
      timerRef.current = null;
    }, 2500); // Auto-hide after 2.5 seconds
  }, []);

  // Cleanup the timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { message, type, visible, show };
}