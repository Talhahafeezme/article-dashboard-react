import React, { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  const submit = (e) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 12 }}>
      <label htmlFor="search" style={{ display: 'none' }}>Search articles</label>
      <input
        id="search"
        type="search"
        placeholder="Search titles..."
        value={value}
        onChange={e => setValue(e.target.value)}
        aria-label="Search articles by title"
        style={{ padding: 8, width: 280 }}
      />
      <button type="submit" style={{ marginLeft: 8, padding: '8px 12px' }}>Search</button>
      <button
        type="button"
        onClick={() => { setValue(''); onSearch(''); }}
        style={{ marginLeft: 8, padding: '8px 12px' }}
      >
        Clear
      </button>
    </form>
  );
}
