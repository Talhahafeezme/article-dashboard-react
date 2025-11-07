import React from 'react';
import { NavLink } from 'react-router-dom';

const linkStyle = {
  textDecoration: 'none',
  padding: '8px 12px',
  borderRadius: 6,
  color: '#1f2933',
  fontWeight: 500,
};

const activeStyle = {
  backgroundColor: '#1f2933',
  color: '#fff',
};

export default function Header() {
  return (
    <header style={{ marginBottom: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ margin: 0 }}>Article Dashboard</h1>
          <p style={{ margin: 0, color: '#666' }}>Secure dashboard showing articles from WP.</p>
        </div>
        <nav style={{ display: 'flex', gap: 12 }}>
          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeStyle : {}),
            })}
          >
            Listing
          </NavLink>
          <NavLink
            to="/upload"
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeStyle : {}),
            })}
          >
            Upload Thumbnail
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

