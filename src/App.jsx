import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { WebsiteDirectory } from './components/WebsiteDirectory';
import { EditWebsiteModal } from './components/EditWebsiteModal';
import { INITIAL_WEBSITES } from './data/websites';
import { Icon } from './components/Icons';
import './App.css';

const STORAGE_KEY = 'ptk_vault_custom_websites_v1';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Customizable Websites State
  const [websites, setWebsites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to load websites from localStorage:', e);
    }
    return INITIAL_WEBSITES;
  });

  const [editingWebsite, setEditingWebsite] = useState(null);
  const [isAddingWebsite, setIsAddingWebsite] = useState(false);
  const [isCustomized, setIsCustomized] = useState(false);

  // Check if current list differs from default
  useEffect(() => {
    const isDifferent = JSON.stringify(websites) !== JSON.stringify(INITIAL_WEBSITES);
    setIsCustomized(isDifferent);
  }, [websites]);

  // Save to localStorage when modified
  const saveWebsitesToStorage = (newWebsites) => {
    setWebsites(newWebsites);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newWebsites));
    } catch (e) {
      console.error('Failed to save websites to localStorage:', e);
    }
  };

  const handleSaveWebsite = (updatedItem) => {
    if (isAddingWebsite) {
      const newItems = [...websites, updatedItem];
      saveWebsitesToStorage(newItems);
      setIsAddingWebsite(false);
    } else if (editingWebsite) {
      const newItems = websites.map(w => w.id === updatedItem.id ? updatedItem : w);
      saveWebsitesToStorage(newItems);
      setEditingWebsite(null);
    }
  };

  const handleDeleteWebsite = (id) => {
    const newItems = websites.filter(w => w.id !== id);
    saveWebsitesToStorage(newItems);
    setEditingWebsite(null);
  };

  const handleResetWebsites = () => {
    if (confirm('Kembalikan semua tautan website ke konfigurasi awal?')) {
      setWebsites(INITIAL_WEBSITES);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <div className="app-layout">
      {/* Top Welcome / Info Banner */}
      <div className="top-banner-bar">
        <div className="top-banner-content">
          <div className="banner-badge">
            <Icon name="sparkles" size={14} />
            <span>Portal Resmi PTK</span>
          </div>
          <p className="banner-text">
            Selamat datang di <strong>PTK Vault</strong>. Akses cepat dan terpadu untuk seluruh tautan sistem informasi dan aplikasi kerja internal.
          </p>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <Navbar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalWebsites={websites.length}
      />

      {/* Main Content Area: Focused Exclusively on Website Directory */}
      <main className="main-content-container">
        <WebsiteDirectory 
          websites={websites}
          onEditWebsite={(web) => setEditingWebsite(web)}
          onAddWebsite={() => setIsAddingWebsite(true)}
          onResetWebsites={handleResetWebsites}
          isCustomized={isCustomized}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
        />
      </main>

      {/* Edit / Add Website Modal */}
      {(editingWebsite || isAddingWebsite) && (
        <EditWebsiteModal 
          website={editingWebsite}
          isNew={isAddingWebsite}
          onSave={handleSaveWebsite}
          onDelete={handleDeleteWebsite}
          onClose={() => {
            setEditingWebsite(null);
            setIsAddingWebsite(false);
          }}
        />
      )}

      {/* Footer */}
      <footer className="footer-container">
        <div className="footer-content">
          <div className="footer-left">
            <div className="footer-brand">
              <span className="footer-brand-title">PTK VAULT</span>
              <span className="footer-badge">v2.0</span>
            </div>
            <p className="footer-desc">
              Portal Terpadu Akses Website & Sistem Informasi Internal PT Pertamina Trans Kontinental.
            </p>
          </div>

          <div className="footer-right">
            <div className="footer-links-group">
              <span className="footer-links-title">Akses Cepat Tautan:</span>
              <div className="footer-links">
                {websites.map((w) => (
                  <a
                    key={w.id}
                    href={w.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link-btn"
                  >
                    {w.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} PT Pertamina Trans Kontinental. Seluruh Hak Cipta Dilindungi.</p>
          <div className="footer-system-status">
            <span className="status-ping"></span>
            <span>Semua Sistem Beroperasi Normal</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;