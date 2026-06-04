import { useState, useCallback } from 'react';
export const useApi = (apiFn) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const execute = useCallback(async (...args) => {
    setLoading(true); setError(null);
    try {
      const res = await apiFn(...args);
      setData(res.data);
      return res.data;
    } catch (e) {
      setError(e.response?.data || e.message);
      throw e;
    } finally { setLoading(false); }
  }, [apiFn]);
  return { data, loading, error, execute };
};
