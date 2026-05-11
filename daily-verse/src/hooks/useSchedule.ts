import { useState, useEffect, useCallback } from 'react';
import { ScheduledTime, Verse, VerseCategory } from '../data/types';
import { loadPreferences, savePreferences } from '../services/storage';
import { rescheduleAllNotifications } from '../services/notifications';
import { getRandomVerse } from '../data/verses';

export function useSchedule() {
  const [times, setTimes] = useState<ScheduledTime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPreferences().then((prefs) => {
      setTimes(prefs.scheduledTimes);
      setLoading(false);
    });
  }, []);

  const updateTimes = useCallback(async (newTimes: ScheduledTime[]) => {
    setTimes(newTimes);
    await savePreferences({ scheduledTimes: newTimes });

    const getVerse = (time: ScheduledTime): Verse =>
      getRandomVerse(time.category);

    await rescheduleAllNotifications(newTimes, getVerse);
  }, []);

  const toggleTime = useCallback(
    async (timeId: string) => {
      const updated = times.map((t) =>
        t.id === timeId ? { ...t, enabled: !t.enabled } : t
      );
      await updateTimes(updated);
    },
    [times, updateTimes]
  );

  const updateTimeCategory = useCallback(
    async (timeId: string, category: VerseCategory | undefined) => {
      const updated = times.map((t) =>
        t.id === timeId ? { ...t, category } : t
      );
      await updateTimes(updated);
    },
    [times, updateTimes]
  );

  const updateTimeHour = useCallback(
    async (timeId: string, hour: number) => {
      const updated = times.map((t) =>
        t.id === timeId ? { ...t, hour } : t
      );
      await updateTimes(updated);
    },
    [times, updateTimes]
  );

  return {
    times,
    loading,
    updateTimes,
    toggleTime,
    updateTimeCategory,
    updateTimeHour,
  };
}
