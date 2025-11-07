import React from 'react';
import useArticles from '../hooks/useArticles';
import LoadingSpinner from '../components/LoadingSpinner';
import UploadThumbnail from '../components/UploadThumbnail';

export default function UploadPage() {
  const { data, loading, error } = useArticles(1, 25);

  return (
    <section>
      <h2 style={{ marginBottom: 12 }}>Upload Thumbnail</h2>
      <p style={{ marginTop: 0, marginBottom: 24, color: '#666' }}>
        Choose an article and upload a JPG or PNG thumbnail (max 2&nbsp;MB).
      </p>

      {loading && <LoadingSpinner />}
      {error && (
        <div role="alert" style={{ color: 'crimson' }}>
          Error: {String(error)}
        </div>
      )}

      {!loading && !error && <UploadThumbnail articles={data.data} showTitle={false} />}
    </section>
  );
}

