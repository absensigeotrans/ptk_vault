import React, { useState, useEffect } from 'react';
import { Icon } from './Icons';

export function Navbar({ 
  searchQuery, 
  setSearchQuery,
  totalWebsites
}) {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      setCurrentDate(now.toLocaleDateString('id-ID', options));
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="navbar-container">
      <div className="navbar-content">
        {/* Brand & Identity */}
        <div className="navbar-brand">
          <div className="brand-logo-badge">
            <div className="brand-logo-inner">
              <span className="brand-dot dot-red"></span>
              <span className="brand-dot dot-blue"></span>
              <span className="brand-dot dot-green"></span>
            </div>
          </div>
          <div className="brand-text">
            <div className="brand-title-wrap">
              <h1 className="brand-title">PTK VAULT</h1>
              <span className="brand-pill">Web Directory</span>
            </div>
            <p className="brand-subtitle">Portal Direktori & Akses Website Layanan Internal</p>
          </div>
        </div>

        {/* Live Date Badge */}
        <div className="navbar-date-badge">
          <Icon name="calendar" size={14} className="date-icon" />
          <span>{currentDate || 'Memuat tanggal...'}</span>
        </div>
      </div>

      {/* Controls Bar (Quick Search and Website Stats) */}
      <div className="navbar-controls-bar single-focus-controls">
        <div className="nav-directory-info">
          <div className="directory-active-badge">
            <Icon name="globe" size={16} />
            <span>Kumpulan Website</span>
            <span className="nav-count-badge">{totalWebsites} Tautan</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="nav-search-wrap">
          <Icon name="search" size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Cari nama website, kategori, URL..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="nav-search-input"
          />
          {searchQuery && (
            <button 
              type="button" 
              className="search-clear-btn"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
            >
              <Icon name="close" size={14} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
