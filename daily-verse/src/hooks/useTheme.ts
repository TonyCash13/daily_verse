import { useState, useEffect, useCallback } from 'react';
import { ThemeId, AppTheme } from '../data/types';
import { themes, getThemeById } from '../themes';
import { loadPreferences, savePreferences } from '../services/storage';

export function useTheme() {
  const [themeId, setThemeId] = useState<ThemeId>('dark');
  const [theme, setTheme] = useState<AppTheme>(themes.dark);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPreferences().then((prefs) => {
      setThemeId(prefs.theme as ThemeId);
      setTheme(getThemeById(prefs.theme));
      setLoading(false);
    });
  }, []);

  const changeTheme = useCallback(async (newThemeId: ThemeId) => {
    const selectedTheme = getThemeById(newThemeId);
    setThemeId(newThemeId);
    setTheme(selectedTheme);
    await savePreferences({ theme: newThemeId });
    return true;
  }, []);

  return { themeId, theme, loading, changeTheme };
}
