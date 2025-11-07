import React from 'react';

export default function LoadingSpinner() {
  return (
    <div role="status" aria-live="polite" style={{ padding: 20, textAlign: 'center' }}>
      <svg width="28" height="28" viewBox="0 0 50 50" aria-hidden>
        <circle cx="25" cy="25" r="20" fill="none" strokeWidth="5" stroke="currentColor" strokeDasharray="31.4 31.4" />
      </svg>
      <div style={{ marginTop: 8 }}>Loading…</div>
    </div>
  );
}
