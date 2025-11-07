import React, { useState } from 'react';

export default function ArticleTable({ articles = [], onUpdateReadingTime }) {
  const [editingId, setEditingId] = useState(null);
  const [value, setValue] = useState('');

  const startEdit = (id, current) => {
    setEditingId(id);
    setValue(String(current ?? ''));
  };

  const cancel = () => {
    setEditingId(null);
    setValue('');
  };

  const save = async (id) => {
    const num = parseInt(value, 10);
    if (Number.isNaN(num) || num < 0) return alert('Enter a valid non-negative integer');
    const result = await onUpdateReadingTime(id, num);
    if (result.success) {
        alert('✅ Reading time updated successfully!');
        setEditingId(null);
      } else {
        alert('❌ Failed to update: ' + (result.error || 'unknown'));
      }
      
  };

  return (
    <table role="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={{ textAlign: 'left', padding: 8 }}>Title</th>
          <th style={{ textAlign: 'left', padding: 8 }}>Author</th>
          <th style={{ textAlign: 'left', padding: 8 }}>Reading time (min)</th>
          <th style={{ padding: 8 }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {articles.length === 0 && (
          <tr>
            <td colSpan="4" style={{ padding: 12 }}>No articles found.</td>
          </tr>
        )}
        {articles.map(a => (
          <tr key={a.id} style={{ borderTop: '1px solid #eee' }}>
            <td style={{ padding: 8 }}>{a.title}</td>
            <td style={{ padding: 8 }}>{a.author_name}</td>
            <td style={{ padding: 8 }}>
              {editingId === a.id ? (
                <input
                  type="number"
                  min="0"
                  value={value}
                  onChange={e => setValue(e.target.value)}
                  aria-label={`Reading time for ${a.title}`}
                />
              ) : (
                a.reading_time ?? '—'
              )}
            </td>
            <td style={{ padding: 8 }}>
              {editingId === a.id ? (
                <>
                  <button onClick={() => save(a.id)}>Save</button>
                  <button onClick={cancel} style={{ marginLeft: 8 }}>Cancel</button>
                </>
              ) : (
                <button onClick={() => startEdit(a.id, a.reading_time)}>Edit</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
