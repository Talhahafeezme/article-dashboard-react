import { useEffect, useState, useCallback } from 'react';
import { fetchArticles, updateReadingTime } from '../services/api';

export default function useArticles(initialPage = 1, initialPerPage = 10) {
  const [page, setPage] = useState(initialPage);
  const [perPage] = useState(initialPerPage);
  const [search, setSearch] = useState('');
  const [data, setData] = useState({ page: 1, per_page: 10, total: 0, totalPages: 0, data: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async (opts = {}) => {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetchArticles({ page: opts.page ?? page, per_page: opts.per_page ?? perPage, search: opts.search ?? search });
      setData(resp);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [page, perPage, search]);

  useEffect(() => {
    load({ page, per_page: perPage, search });
  }, [page, perPage, search, load]);

  const doSearch = (q) => {
    setPage(1);
    setSearch(q);
  };

  const goToPage = (p) => setPage(p);

  const patchReadingTime = async (articleId, newReadingTime) => {
    const prev = data;
    try {
      setData(prev => ({
        ...prev,
        data: prev.data.map(item => item.id === articleId ? { ...item, reading_time: newReadingTime } : item)
      }));
      await updateReadingTime(articleId, newReadingTime);
      return { success: true };
    } catch (err) {
      setData(prev);
      return { success: false, error: err?.response?.data?.message || err.message };
    }
  };

  return {
    data,
    loading,
    error,
    page,
    perPage,
    search,
    doSearch,
    goToPage,
    reload: load,
    patchReadingTime,
  };
}
