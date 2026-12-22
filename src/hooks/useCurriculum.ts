import {useCallback, useEffect, useState} from 'react';
import type {LoadedCurriculum} from '../types/curriculum';
import {loadCurriculum} from '../utils/jsonLoader';

interface UseCurriculumResult {
  data: LoadedCurriculum | null;
  loading: boolean;
  error: string | null;
  reload: () => void;
}

export function useCurriculum(): UseCurriculumResult {
  const [data, setData] = useState<LoadedCurriculum | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<number>(0);

  const reload = useCallback(() => {
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    loadCurriculum()
      .then((loaded) => {
        if (!active) return;
        setData(loaded);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load theorem data.');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  return {data, loading, error, reload};
}
