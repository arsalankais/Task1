export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'ak-theme';

export function isValidTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

export function resolveInitialTheme(
  storedValue: string | null | undefined,
  prefersDark: boolean
): Theme {
  if (isValidTheme(storedValue)) {
    return storedValue;
  }
  return prefersDark ? 'dark' : 'light';
}

export function toggleTheme(current: Theme): Theme {
  return current === 'dark' ? 'light' : 'dark';
}
