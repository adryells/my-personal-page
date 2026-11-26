import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';

type SchemeOverride = 'light' | 'dark' | null;

interface ThemeContextType {
  darkMode: boolean;
  schemeOverride: SchemeOverride;
  toggleDarkMode: () => void;
}

const STORAGE_KEY = 'color-scheme';
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemDark(): boolean {
  return typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches;
}

function getStoredOverride(): SchemeOverride {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function syncMetaColorScheme(override: SchemeOverride) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', override ?? 'light dark');
  }
}

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [schemeOverride, setSchemeOverride] = useState<SchemeOverride>(() => getStoredOverride());
  const [systemDark, setSystemDark] = useState<boolean>(() => getSystemDark());

  const darkMode = schemeOverride ? schemeOverride === 'dark' : systemDark;

  useEffect(() => {
    syncMetaColorScheme(schemeOverride);
  }, [schemeOverride]);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const onChange = (e: MediaQueryListEvent) => {
      setSystemDark(e.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const next = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null;
        setSchemeOverride(next);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleDarkMode = useCallback(() => {
    const currentlyDark = schemeOverride ? schemeOverride === 'dark' : systemDark;
    const target: 'light' | 'dark' = currentlyDark ? 'light' : 'dark';
    const systemScheme: 'light' | 'dark' = systemDark ? 'dark' : 'light';

    if (target === systemScheme) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
      setSchemeOverride(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // ignore storage errors
      }
      setSchemeOverride(target);
    }
  }, [schemeOverride, systemDark]);

  return (
    <ThemeContext.Provider value={{ darkMode, schemeOverride, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
