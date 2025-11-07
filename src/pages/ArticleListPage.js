import React from 'react';
import useArticles from '../hooks/useArticles';
import LoadingSpinner from '../components/LoadingSpinner';
import SearchBar from '../components/SearchBar';
import ArticleTable from '../components/ArticleTable';
import Pagination from '../components/Pagination';

export default function ArticleListPage() {
  const {
    data,
    loading,
    error,
    page,
    doSearch,
    goToPage,
    patchReadingTime,
  } = useArticles(1, 10);

  return (
    <section>
      <SearchBar onSearch={doSearch} />
      {loading && <LoadingSpinner />}
      {error && (
        <div role="alert" style={{ color: 'crimson' }}>
          Error: {String(error)}
        </div>
      )}

      {!loading && !error && (
        <>
          <ArticleTable articles={data.data} onUpdateReadingTime={patchReadingTime} />
          <Pagination page={page} totalPages={data.totalPages || 0} onPage={goToPage} />
          <div style={{ marginTop: 12, color: '#666' }}>Total: {data.total}</div>
        </>
      )}
    </section>
  );
}

