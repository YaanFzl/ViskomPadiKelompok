import React, { useState } from 'react';
import CountUp from 'react-countup';
import predictions from '../data/predictions.json';
import { Check, X, FileText, AlertCircle, CheckCircle2 } from 'lucide-react';

const Predictions = () => {
  const [filter, setFilter] = useState('all');

  const model3 = predictions.model_3_predictions;
  const data = model3.actual.map((actual, i) => ({
    id: i + 1,
    actual,
    predicted: model3.predicted[i],
    correct: model3.correct[i],
  }));

  const filteredData = data.filter(item => {
    if (filter === 'correct') return item.correct;
    if (filter === 'incorrect') return !item.correct;
    return true;
  });

  const correctCount = model3.correct.filter(Boolean).length;
  const incorrectCount = model3.correct.length - correctCount;
  const accuracy = ((correctCount / model3.correct.length) * 100).toFixed(2);

  const getClassColor = (className) => {
    const colors = {
      'Bacterial leaf blight': '#2563eb',
      'Brown spot': '#7c3aed',
      'Leaf smut': '#0d9488'
    };
    return colors[className] || '#64748b';
  };

  // Terjemahan nama kelas
  const translateClass = (className) => {
    const translations = {
      'Bacterial leaf blight': 'Hawar Daun Bakteri',
      'Brown spot': 'Bercak Coklat',
      'Leaf smut': 'Jamur Daun'
    };
    return translations[className] || className;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header Statistik */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        <div className="card animate-fade-in card-accent-teal">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="stat-icon stat-icon-emerald" style={{ width: '40px', height: '40px' }}>
              <CheckCircle2 size={18} />
            </div>
            <div>
              <p className="text-xs text-secondary">Benar</p>
              <p className="text-xl font-bold text-success">
                <CountUp end={correctCount} duration={1.5} />
              </p>
            </div>
          </div>
        </div>

        <div className="card animate-fade-in animation-delay-100">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="stat-icon" style={{
              width: '40px',
              height: '40px',
              background: 'var(--danger-bg)',
              color: 'var(--danger)'
            }}>
              <AlertCircle size={18} />
            </div>
            <div>
              <p className="text-xs text-secondary">Salah</p>
              <p className="text-xl font-bold text-danger">
                <CountUp end={incorrectCount} duration={1.5} />
              </p>
            </div>
          </div>
        </div>

        <div className="card animate-fade-in animation-delay-200 card-accent-blue">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="stat-icon stat-icon-blue" style={{ width: '40px', height: '40px' }}>
              <FileText size={18} />
            </div>
            <div>
              <p className="text-xs text-secondary">Akurasi</p>
              <p className="text-xl font-bold" style={{ color: 'var(--accent-blue)' }}>
                <CountUp end={parseFloat(accuracy)} duration={2} decimals={2} suffix="%" />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Kartu Tabel Utama */}
      <div className="card animate-fade-in animation-delay-300">
        <div className="flex-between mb-6">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-icon section-icon-blue">
              <FileText size={18} />
            </div>
            <div>
              <h2 className="section-title">Log Prediksi</h2>
              <p className="section-subtitle">Detail prediksi Model 3</p>
            </div>
          </div>

          <div className="filter-group">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Semua ({data.length})
            </button>
            <button
              className={`filter-btn ${filter === 'correct' ? 'active' : ''}`}
              onClick={() => setFilter('correct')}
            >
              <Check size={14} /> Benar
            </button>
            <button
              className={`filter-btn ${filter === 'incorrect' ? 'active' : ''}`}
              onClick={() => setFilter('incorrect')}
            >
              <X size={14} /> Salah
            </button>
          </div>
        </div>

        <div className="overflow-x-auto" style={{ borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '70px' }}>ID</th>
                <th>Kelas Aktual</th>
                <th>Kelas Prediksi</th>
                <th style={{ width: '120px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => (
                <tr key={item.id}>
                  <td className="mono text-muted text-xs">
                    #{item.id.toString().padStart(3, '0')}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: getClassColor(item.actual),
                          flexShrink: 0
                        }}
                      ></div>
                      <span className="font-medium">{translateClass(item.actual)}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: getClassColor(item.predicted),
                          flexShrink: 0
                        }}
                      ></div>
                      <span
                        className="font-medium"
                        style={{ color: item.correct ? 'var(--text-primary)' : 'var(--danger)' }}
                      >
                        {translateClass(item.predicted)}
                      </span>
                    </div>
                  </td>
                  <td>
                    {item.correct ? (
                      <span className="badge badge-success">
                        <Check size={12} /> Cocok
                      </span>
                    ) : (
                      <span className="badge badge-danger">
                        <X size={12} /> Tidak Cocok
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex-between mt-4 pt-4 text-sm text-secondary" style={{ borderTop: '1px solid var(--border-color)' }}>
          <span>Menampilkan {filteredData.length} dari {data.length} prediksi</span>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2563eb' }}></div>
              Hawar Daun
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#7c3aed' }}></div>
              Bercak Coklat
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#0d9488' }}></div>
              Jamur Daun
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Predictions;
