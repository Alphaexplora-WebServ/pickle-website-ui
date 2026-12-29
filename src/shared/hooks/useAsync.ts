import { useCallback, useEffect, useState, type DependencyList } from 'react';

export const errorMessage = (error: unknown) => (error instanceof Error ? error.message : 'Something went wrong. Try again.');

/** Loads data, tracks loading and error, and ignores answers that arrive late. */
export const useAsync = <T,>(load: () => Promise<T>, deps: DependencyList) => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let current = true;
    setIsLoading(true);
    setError(null);
    load()
      .then((value) => current && setData(value))
      .catch((e) => current && setError(errorMessage(e)))
      .finally(() => current && setIsLoading(false));
    return () => { current = false; };
  }, [...deps, version]);

  return { data, isLoading, error, reload: useCallback(() => setVersion((v) => v + 1), []) };
};
