import React from 'react';
import useArticles from './hooks/useArticles';
import LoadingSpinner from './components/LoadingSpinner';
import SearchBar from './components/SearchBar';
import ArticleTable from './components/ArticleTable';
import Pagination from './components/Pagination';
import UploadThumbnail from "./components/UploadThumbnail";

export default function App() {
  const { data, loading, error, page, perPage, doSearch, goToPage, patchReadingTime } = useArticles(1, 10);

  return (
    <div style={{ maxWidth: 900, margin: '24px auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Article Dashboard</h1>
      <p style={{ color: '#666' }}>Secure dashboard showing articles from WP.</p>

      <SearchBar onSearch={doSearch} />
      {loading && <LoadingSpinner />}
      {error && <div role="alert" style={{ color: 'crimson' }}>Error: {String(error)}</div>}

      {!loading && !error && (
  <>
    <ArticleTable articles={data.data} onUpdateReadingTime={patchReadingTime} />
    <Pagination page={page} totalPages={data.totalPages || 0} onPage={goToPage} />
    <div style={{ marginTop: 12, color: "#666" }}>Total: {data.total}</div>

    {/* Upload form */}
    <UploadThumbnail articles={data.data} />
  </>
)}

    </div>
  );
}
