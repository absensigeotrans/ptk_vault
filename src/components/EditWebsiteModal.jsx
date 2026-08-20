import React, { useState, useEffect } from 'react';
import { Icon } from './Icons';
import { WEBSITE_CATEGORIES } from '../data/websites';

const AVAILABLE_ICONS = [
  { id: 'map-pin', label: 'Lokasi / GeoTrans' },
  { id: 'car', label: 'Mobil / Kendaraan' },
  { id: 'building', label: 'Gedung / Ruangan' },
  { id: 'globe', label: 'Web Global' },
  { id: 'shield', label: 'Keamanan / K3' },
  { id: 'ship', label: 'Kapal / Maritim' },
  { id: 'cloud', label: 'Cloud / Drive' },
  { id: 'lifebuoy', label: 'Helpdesk / Support' },
  { id: 'users', label: 'User / HR' },
  { id: 'briefcase', label: 'Bisnis / Pekerjaan' }
];

export function EditWebsiteModal({ 
  website, 
  isNew = false, 
  onSave, 
  onDelete, 
  onClose 
}) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Absensi & GeoTrans');
  const [customCategory, setCustomCategory] = useState('');
  const [badge, setBadge] = useState('');
  const [icon, setIcon] = useState('globe');
  const [status, setStatus] = useState('Online');

  useEffect(() => {
    if (website) {
      setTitle(website.title || '');
      setUrl(website.url || '');
      setDescription(website.description || '');
      setCategory(website.category || 'Absensi & GeoTrans');
      setBadge(website.badge || '');
      setIcon(website.icon || 'globe');
      setStatus(website.status || 'Online');
    } else {
      setTitle('');
      setUrl('');
      setDescription('');
      setCategory('Absensi & GeoTrans');
      setBadge('Web Internal');
      setIcon('globe');
      setStatus('Online');
    }
  }, [website]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) {
      alert('Nama website dan link URL wajib diisi!');
      return;
    }

    const finalCategory = category === 'Lainnya' ? (customCategory.trim() || 'Lainnya') : category;

    const updatedWebsite = {
      id: website?.id || `web-${Date.now()}`,
      title: title.trim(),
      url: url.trim().startsWith('http://') || url.trim().startsWith('https://') 
        ? url.trim() 
        : `https://${url.trim()}`,
      description: description.trim() || 'Tautan sistem internal PTK.',
      category: finalCategory,
      badge: badge.trim() || 'Internal',
      icon: icon,
      status: status,
      isPopular: website?.isPopular ?? true,
      tags: website?.tags || [finalCategory]
    };

    onSave(updatedWebsite);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container edit-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-meta-top">
            <span className="badge-pill badge-primary">
              <Icon name="edit" size={14} />
              {isNew ? 'Tambah Tautan Baru' : 'Kustomisasi Link Website'}
            </span>
          </div>

          <button 
            type="button" 
            className="modal-close-btn" 
            onClick={onClose}
            aria-label="Tutup Editor"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        {/* Modal Title */}
        <div className="modal-title-area">
          <h2 className="modal-title">
            {isNew ? 'Tambah Website ke Direktori' : `Edit Tautan: ${title || 'Website'}`}
          </h2>
          <p className="modal-subtitle-text">
            Anda dapat mengubah URL, nama tautan, kategori, serta icon sesuai kebutuhan.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="edit-form-body">
          <div className="form-group">
            <label className="form-label" htmlFor="web-title">
              Nama / Judul Website <span className="req-star">*</span>
            </label>
            <input 
              id="web-title"
              type="text" 
              className="form-input" 
              placeholder="Contoh: Absensi GeoTrans Dashboard"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="web-url">
              Alamat Link (URL) <span className="req-star">*</span>
            </label>
            <div className="url-input-wrap">
              <Icon name="globe" size={16} className="input-icon" />
              <input 
                id="web-url"
                type="url" 
                className="form-input url-input" 
                placeholder="https://..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>
            <span className="form-hint">Pastikan URL diawali dengan https://</span>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label" htmlFor="web-category">Kategori</label>
              <select 
                id="web-category"
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {WEBSITE_CATEGORIES.filter(c => c !== 'Semua').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
                <option value="Lainnya">+ Kategori Lainnya</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="web-badge">Badge / Label Singkat</label>
              <input 
                id="web-badge"
                type="text" 
                className="form-input" 
                placeholder="Misal: Dashboard, Driver, Ruangan"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
              />
            </div>
          </div>

          {category === 'Lainnya' && (
            <div className="form-group">
              <label className="form-label" htmlFor="custom-category">Tulis Kategori Baru</label>
              <input 
                id="custom-category"
                type="text" 
                className="form-input" 
                placeholder="Nama kategori kustom..."
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="web-desc">Deskripsi Singkat</label>
            <textarea 
              id="web-desc"
              className="form-textarea" 
              rows="2"
              placeholder="Deskripsi fungsi atau penjelasan ringkas tautan website..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Pilih Icon Kartu</label>
            <div className="icon-selector-grid">
              {AVAILABLE_ICONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`icon-choice-btn ${icon === item.id ? 'selected' : ''}`}
                  onClick={() => setIcon(item.id)}
                  title={item.label}
                >
                  <Icon name={item.id} size={18} />
                  <span className="icon-choice-label">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Form Actions */}
          <div className="edit-modal-footer">
            <div className="footer-actions-left">
              {!isNew && onDelete && (
                <button 
                  type="button" 
                  className="btn-delete-link"
                  onClick={() => {
                    if (confirm(`Yakin ingin menghapus tautan "${title}"?`)) {
                      onDelete(website.id);
                    }
                  }}
                >
                  <Icon name="trash" size={15} />
                  <span>Hapus</span>
                </button>
              )}
            </div>

            <div className="footer-actions-right">
              <button type="button" className="btn-cancel" onClick={onClose}>
                Batal
              </button>
              <button type="submit" className="btn-save-link">
                <Icon name="check" size={16} />
                <span>Simpan Tautan</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
