import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Predictions from './components/Predictions';
import Methodology from './components/Methodology';
import About from './components/About';
import IntroScreen from './components/IntroScreen';
import { LayoutDashboard, FileText, Activity, BookOpen, Info } from 'lucide-react';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeTab, setActiveTab] = useState('about');

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  // Show intro screen first
  if (showIntro) {
    return <IntroScreen onComplete={handleIntroComplete} />;
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Header Profesional */}
      <header style={{
        borderBottom: '1px solid var(--border-color)',
        background: 'var(--bg-secondary)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div className="vision-container flex-between" style={{ padding: '0.875rem 2rem' }}>
          {/* Bagian Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            <div style={{
              padding: '0.625rem',
              background: 'var(--accent-blue)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Activity size={20} style={{ color: 'white' }} />
            </div>
            <div>
              <h1 style={{
                fontSize: '1.125rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em'
              }}>
                Penyakit pada Padi
              </h1>
              <p style={{
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.02em'
              }}>
                Visi Komputer
              </p>
            </div>
          </div>

          {/* Navigasi */}
          <div className="filter-group">
            <button
              className={`filter-btn ${activeTab === 'about' ? 'active' : ''}`}
              onClick={() => setActiveTab('about')}
            >
              <Info size={16} />
              Tentang
            </button>
            <button
              className={`filter-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard size={16} />
              Dasbor
            </button>
            <button
              className={`filter-btn ${activeTab === 'methodology' ? 'active' : ''}`}
              onClick={() => setActiveTab('methodology')}
            >
              <BookOpen size={16} />
              Metodologi
            </button>
            <button
              className={`filter-btn ${activeTab === 'predictions' ? 'active' : ''}`}
              onClick={() => setActiveTab('predictions')}
            >
              <FileText size={16} />
              Prediksi
            </button>
          </div>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="vision-container" style={{ paddingTop: '1.5rem', paddingBottom: '2rem' }}>
        {activeTab === 'about' && <About />}
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'methodology' && <Methodology />}
        {activeTab === 'predictions' && <Predictions />}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border-color)',
        background: 'var(--bg-secondary)'
      }}>
        <div className="vision-container" style={{
          textAlign: 'center',
          padding: '1.25rem 2rem',
          fontSize: '0.813rem',
          color: 'var(--text-muted)'
        }}>
          <p>
            © 2025 Sistem Komputer Visi
            <span style={{ margin: '0 0.75rem', color: 'var(--border-color)' }}>|</span>
            Pipeline GLCM + SVM
            <span style={{ margin: '0 0.75rem', color: 'var(--border-color)' }}>|</span>
            <span style={{ color: 'var(--success)', fontWeight: 500 }}>Akurasi 91,67%</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
