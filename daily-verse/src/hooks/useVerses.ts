import { useState, useEffect, useCallback } from 'react';
import { Verse, VerseCategory } from '../data/types';
import { getDailyVerse, getRandomVerse, getVersesByCategory, ALL_VERSES } from '../data/verses';
import { addToLastVerses } from '../services/storage';

export function useDailyVerse(category?: VerseCategory) {
  const [verse, setVerse] = useState<Verse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const v = getDailyVerse(category);
    setVerse(v);
    addToLastVerses(v);
    setLoading(false);
  }, [category]);

  return { verse, loading };
}

export function useRandomVerse(category?: VerseCategory) {
  const [verse, setVerse] = useState<Verse | null>(null);
  const [loading, setLoading] = useState(false);

  const getNew = useCallback(() => {
    setLoading(true);
    const v = getRandomVerse(category);
    setVerse(v);
    addToLastVerses(v);
    setLoading(false);
    return v;
  }, [category]);

  useEffect(() => {
    getNew();
  }, [getNew]);

  return { verse, loading, getNew };
}

export function useVersesByCategory(category: VerseCategory) {
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setVerses(getVersesByCategory(category));
    setLoading(false);
  }, [category]);

  return { verses, loading };
}

export function useAllVerses() {
  return { verses: ALL_VERSES };
}
