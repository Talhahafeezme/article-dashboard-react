import React from 'react';

export default function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null;
  const pages = [];
  const low = Math.max(1, page - 2);
  const high = Math.min(totalPages, page + 2);
  for (let p = low; p <= high; p++) pages.push(p);

  return (
    <nav aria-label="Pagination" style={{ marginTop: 12 }}>
      <button onClick={() => onPage(1)} disabled={page === 1} aria-label="Go to first page">«</button>
      <button onClick={() => onPage(page - 1)} disabled={page === 1} aria-label="Previous page">‹</button>
      {pages.map(p => (
        <button
          key={p}
          aria-current={p === page ? 'page' : undefined}
          onClick={() => onPage(p)}
          style={{ fontWeight: p === page ? 'bold' : 'normal', marginLeft: 6 }}
        >
          {p}
        </button>
      ))}
      <button onClick={() => onPage(page + 1)} disabled={page === totalPages} aria-label="Next page">›</button>
      <button onClick={() => onPage(totalPages)} disabled={page === totalPages} aria-label="Go to last page">»</button>
    </nav>
  );
}
