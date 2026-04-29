'use client';

import { useCallback, useEffect, useState } from 'react';

async function readJsonSafe(response: Response) {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return null;
  }
  return response.json();
}

export function useApiData<T>(url: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    if (!url) {
      setData(null);
      setLoading(false);
      setError('');
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(url, {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
        signal: controller.signal,
      });

      const payload = (await readJsonSafe(response)) as { error?: string } | T | null;
      if (!response.ok) {
        const message = payload && typeof payload === 'object' && 'error' in payload ? payload.error : '데이터를 불러오지 못했습니다.';
        throw new Error(message || '데이터를 불러오지 못했습니다.');
      }

      setData(payload as T);
    } catch (error) {
      if (controller.signal.aborted) return;
      setError(error instanceof Error ? error.message : '데이터를 불러오지 못했습니다.');
      setData(null);
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }

    return () => controller.abort();
  }, [url]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function run() {
      if (!url) {
        if (active) {
          setData(null);
          setLoading(false);
          setError('');
        }
        return;
      }

      setLoading(true);
      setError('');

      try {
        const response = await fetch(url, {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store',
          signal: controller.signal,
        });

        const payload = (await readJsonSafe(response)) as { error?: string } | T | null;
        if (!response.ok) {
          const message = payload && typeof payload === 'object' && 'error' in payload ? payload.error : '데이터를 불러오지 못했습니다.';
          throw new Error(message || '데이터를 불러오지 못했습니다.');
        }

        if (active) {
          setData(payload as T);
        }
      } catch (error) {
        if (controller.signal.aborted || !active) return;
        setError(error instanceof Error ? error.message : '데이터를 불러오지 못했습니다.');
        setData(null);
      } finally {
        if (active && !controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    run();

    return () => {
      active = false;
      controller.abort();
    };
  }, [url]);

  return { data, loading, error, refetch: fetchData };
}
