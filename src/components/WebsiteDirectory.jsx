import React, { useState, useMemo } from 'react';
import { Icon } from './Icons';

export function WebsiteDirectory({ 
  websites, 
  onEditWebsite, 
  onAddWebsite, 
  onResetWebsites,
  isCustomized,
  searchQuery, 
  onClearSearch 
}) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [copiedId, setCopiedId] = useState(null);

  // Compute categories dynamically from active websites
  const categories = useMemo(() => {
    const set = new Set(['Semua']);
    websites.forEach(w => {
      if (w.category) set.add(w.category);
    });
    return Array.from(set);
  }, [websites]);

  // Filter websites based on category and search query
  const filteredWebsites = useMemo(() => {
    return websites.filter((item) => {
      const matchCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
      
      if (!searchQuery.trim()) {
        return matchCategory;
      }

      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchCategoryText = item.category.toLowerCase().includes(q);
      const matchUrl = item.url.toLowerCase().includes(q);
      const matchTags = item.tags?.some(tag => tag.toLowerCase().includes(q)) ?? false;

      return matchCategory && (matchTitle || matchDesc || matchCategoryText || matchUrl || matchTags);
    });
  }, [websites, selectedCategory, searchQuery]);

  const handleCopyLink = (e, website) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(website.url);
    setCopiedId(website.id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <section className="directory-section" aria-label="Kumpulan Website Internal">
      {/* Category Pills & Info */}
      <div className="section-header-bar">
        <div className="section-header-left">
          <h2 className="section-heading">
            <span className="heading-accent">Kumpulan Website</span> & Portal Layanan
          </h2>
          <p className="section-subtext">
            Daftar lengkap akses cepat sistem informasi, portal kerja, dan aplikasi operasional internal PTK.
          </p>
        </div>

        <div className="section-header-actions">
          {isCustomized && onResetWebsites && (
            <button 
              type="button" 
              className="btn-header-secondary"
              onClick={onResetWebsites}
              title="Kembalikan tautan ke daftar default"
            >
              <Icon name="rotate-ccw" size={15} />
              <span>Reset Default</span>
            </button>
          )}

          {onAddWebsite && (
            <button 
              type="button" 
              className="btn-header-primary"
              onClick={onAddWebsite}
            >
              <Icon name="plus" size={16} />
              <span>Tambah Tautan</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Pills Row */}
      <div className="category-pills-row">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Websites Grid */}
      {filteredWebsites.length > 0 ? (
        <div className="websites-grid">
          {filteredWebsites.map((web) => (
            <article key={web.id} className="website-card">
              {/* Card Top Row: Icon, Badges, Status */}
              <div className="card-top">
                <div className="card-icon-box">
                  <Icon name={web.icon || 'globe'} size={24} />
                </div>
                <div className="card-badges">
                  {web.badge && (
                    <span className="badge-pill badge-primary">
                      {web.badge}
                    </span>
                  )}
                  <span className={`badge-pill ${web.status === 'Online' ? 'status-online' : 'status-internal'}`}>
                    <span className="status-dot"></span>
                    {web.status || 'Online'}
                  </span>
                </div>
              </div>

              {/* Title & Category */}
              <div className="card-body">
                <span className="card-category-label">{web.category}</span>
                <h3 className="card-title">
                  <a href={web.url} target="_blank" rel="noopener noreferrer">
                    {web.title}
                  </a>
                </h3>
                <p className="card-description">{web.description}</p>
                <div className="card-url-preview">
                  <Icon name="globe" size={12} />
                  <span>{web.url}</span>
                </div>
              </div>

              {/* Tags */}
              {web.tags && web.tags.length > 0 && (
                <div className="card-tags">
                  {web.tags.map((tag, idx) => (
                    <span key={idx} className="card-tag">#{tag}</span>
                  ))}
                </div>
              )}

              {/* Card Action Buttons */}
              <div className="card-actions">
                <a 
                  href={web.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-card-launch"
                >
                  <span>Buka Website</span>
                  <Icon name="external-link" size={15} />
                </a>

                <button 
                  type="button" 
                  className={`btn-card-copy ${copiedId === web.id ? 'copied' : ''}`}
                  onClick={(e) => handleCopyLink(e, web)}
                  title="Salin tautan ke clipboard"
                  aria-label={`Salin tautan untuk ${web.title}`}
                >
                  <Icon name={copiedId === web.id ? "check" : "copy"} size={16} />
                  <span className="copy-text">
                    {copiedId === web.id ? "Tersalin!" : "Salin"}
                  </span>
                </button>

                {onEditWebsite && (
                  <button 
                    type="button" 
                    className="btn-card-edit"
                    onClick={() => onEditWebsite(web)}
                    title="Kustomisasi link website ini"
                    aria-label={`Edit tautan ${web.title}`}
                  >
                    <Icon name="edit" size={15} />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="empty-state-box">
          <div className="empty-state-icon">
            <Icon name="search" size={40} />
          </div>
          <h3>Tidak ada website yang cocok</h3>
          <p>
            Hasil pencarian untuk "{searchQuery}" pada kategori "{selectedCategory}" tidak ditemukan.
          </p>
          <button 
            type="button" 
            className="btn-reset-filter"
            onClick={() => {
              setSelectedCategory('Semua');
              if (onClearSearch) onClearSearch();
            }}
          >
            Reset Pencarian & Filter
          </button>
        </div>
      )}
    </section>
  );
}
