import React from 'react';
import CountUp from 'react-countup';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import results from '../data/results_summary.json';
import {
  TrendingUp,
  Clock,
  CheckCircle,
  ArrowUpRight,
  Zap,
  Target,
  Cpu,
  BarChart3,
  Grid3X3,
  TargetIcon,
} from 'lucide-react';

const Dashboard = () => {
  const { metadata, model_1, model_2, model_3 } = results;

  // Data Grafik
  const accuracyData = [
    {
      name: 'Model 1',
      fullName: 'Fitur Lengkap (88)',
      accuracy: parseFloat((model_1.performance.test_accuracy * 100).toFixed(1)),
      color: '#2563eb'
    },
    {
      name: 'Model 2',
      fullName: 'HSV Dikurangi (72)',
      accuracy: parseFloat((model_2.performance.test_accuracy * 100).toFixed(1)),
      color: '#7c3aed'
    },
    {
      name: 'Model 3',
      fullName: 'Tekstur Minimal (40)',
      accuracy: parseFloat((model_3.performance.test_accuracy * 100).toFixed(1)),
      color: '#0d9488'
    },
  ];

  // Data metrik per kelas
  const classMetricsData = Object.entries(model_3.per_class_metrics).map(([name, metrics], index) => ({
    name: name,
    shortName: name.split(' ')[0],
    f1: parseFloat((metrics.f1_score * 100).toFixed(1)),
    precision: parseFloat((metrics.precision * 100).toFixed(1)),
    recall: parseFloat((metrics.recall * 100).toFixed(1)),
    color: ['#2563eb', '#7c3aed', '#0d9488'][index],
    bgClass: ['progress-fill-blue', 'progress-fill-purple', 'progress-fill-teal'][index]
  }));

  // Tooltip Kustom
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="custom-tooltip-label">{payload[0].payload.fullName}</p>
          <p className="custom-tooltip-value">{payload[0].value}%</p>
        </div>
      );
    }
    return null;
  };

  // Komponen Matriks Konfusi
  const ConfusionMatrix = ({ matrix, labels }) => {
    const getCellClass = (value, rowIdx, colIdx) => {
      if (rowIdx === colIdx) {
        return value >= 10 ? 'matrix-cell-high' : 'matrix-cell-medium';
      } else {
        return value === 0 ? 'matrix-cell-zero' : 'matrix-cell-low';
      }
    };

    const shortLabels = labels.map(l => {
      const words = l.split(' ');
      return words.length > 1 ? words[0].slice(0, 3) + '.' : l.slice(0, 4);
    });

    return (
      <div className="matrix-container">
        <div className="flex-between mb-4 text-xs text-secondary">
          <span>Aktual ↓ / Prediksi →</span>
        </div>

        <div
          className="matrix-grid"
          style={{
            gridTemplateColumns: `80px repeat(${labels.length}, 1fr)`,
            gridTemplateRows: `40px repeat(${labels.length}, 1fr)`
          }}
        >
          <div className="matrix-cell matrix-cell-header"></div>

          {shortLabels.map((label, i) => (
            <div key={`h-${i}`} className="matrix-cell matrix-cell-header" title={labels[i]}>
              {label}
            </div>
          ))}

          {matrix.map((row, rowIdx) => (
            <React.Fragment key={`row-${rowIdx}`}>
              <div className="matrix-cell matrix-cell-label" title={labels[rowIdx]}>
                {shortLabels[rowIdx]}
              </div>

              {row.map((value, colIdx) => (
                <div
                  key={`cell-${rowIdx}-${colIdx}`}
                  className={`matrix-cell matrix-cell-value ${getCellClass(value, rowIdx, colIdx)}`}
                  title={`Aktual: ${labels[rowIdx]}, Prediksi: ${labels[colIdx]}, Jumlah: ${value}`}
                >
                  {value}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>

        <div className="flex gap-4 mt-4 text-xs">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#dcfce7' }}></div>
            <span className="text-secondary">Benar</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#fee2e2' }}></div>
            <span className="text-secondary">Salah</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard-grid">
      {/* Baris Statistik Utama */}
      <div className="col-span-12">
        <div className="section-header">
          <div className="section-icon section-icon-blue">
            <BarChart3 size={18} />
          </div>
          <div>
            <h2 className="section-title">Ringkasan Sistem</h2>
            <p className="section-subtitle">Metrik performa keseluruhan</p>
          </div>
        </div>

        <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {/* Gambar Diproses */}
          <div className="card stat-card card-accent-blue animate-fade-in">
            <div className="stat-icon stat-icon-blue">
              <CheckCircle size={22} />
            </div>
            <div>
              <p className="stat-label">Gambar Diproses</p>
              <h3 className="stat-value">
                <CountUp end={metadata.total_images_processed} duration={2} />
              </h3>
            </div>
          </div>

          {/* Waktu Pemrosesan */}
          <div className="card stat-card card-accent-purple animate-fade-in animation-delay-100">
            <div className="stat-icon stat-icon-purple">
              <Clock size={22} />
            </div>
            <div>
              <p className="stat-label">Waktu Pemrosesan</p>
              <h3 className="stat-value">
                <CountUp
                  end={metadata.processing_time_seconds}
                  duration={2}
                  decimals={1}
                  suffix=" detik"
                />
              </h3>
            </div>
          </div>

          {/* Akurasi Terbaik */}
          <div className="card stat-card card-accent-teal animate-fade-in animation-delay-200">
            <div className="stat-icon stat-icon-teal">
              <TrendingUp size={22} />
            </div>
            <div>
              <p className="stat-label">Akurasi Terbaik</p>
              <h3 className="stat-value stat-value-success">
                <CountUp
                  end={91.67}
                  duration={2.5}
                  decimals={2}
                  suffix="%"
                />
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Perbandingan Benchmark */}
      <div className="col-span-12">
        <div className="card benchmark-container">
          <div className="flex-between mb-6">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <div className="section-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #16a34a)' }}>
                <Target size={18} />
              </div>
              <div>
                <h2 className="section-title">Analisis Benchmark</h2>
                <p className="section-subtitle">Perbandingan dengan jurnal asli</p>
              </div>
            </div>
            <span className="badge badge-success">
              <TargetIcon size={12} /> Better dari Jurnal
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '1.5rem 0' }}>
            <div style={{ textAlign: 'center' }}>
              <p className="text-sm text-secondary mb-2">Jurnal Asli</p>
              <div className="benchmark-value benchmark-value-old">73,33%</div>
              <p className="text-xs text-muted mt-2">Akurasi Baseline</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: '80px',
                height: '2px',
                background: 'linear-gradient(90deg, #94a3b8, #16a34a)',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  right: '-4px',
                  top: '-3px',
                  width: '8px',
                  height: '8px',
                  borderTop: '2px solid #16a34a',
                  borderRight: '2px solid #16a34a',
                  transform: 'rotate(45deg)'
                }}></div>
              </div>
              <div className="benchmark-improvement">
                <ArrowUpRight size={14} />
                +18,34%
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <p className="text-sm text-secondary mb-2">Sistem Kami</p>
              <div className="benchmark-value benchmark-value-new">
                <CountUp end={91.67} duration={3} decimals={2} suffix="%" />
              </div>
              <p className="text-xs text-muted mt-2">Akurasi Tercapai</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grafik Utama */}
      <div className="col-span-8 card">
        <div className="section-header">
          <div className="section-icon section-icon-blue">
            <BarChart3 size={18} />
          </div>
          <div>
            <h2 className="section-title">Perbandingan Akurasi Model</h2>
            <p className="section-subtitle">Akurasi testing pada setiap konfigurasi</p>
          </div>
        </div>

        <div className="chart-container" style={{ height: '320px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={accuracyData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              barCategoryGap="20%"
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
              />
              <YAxis
                domain={[0, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.02)' }} />
              <Bar
                dataKey="accuracy"
                radius={[6, 6, 0, 0]}
                animationBegin={200}
                animationDuration={1200}
              >
                {accuracyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Matriks Konfusi */}
      <div className="col-span-4 card">
        <div className="section-header">
          <div className="section-icon section-icon-teal">
            <Grid3X3 size={18} />
          </div>
          <div>
            <h2 className="section-title">Matriks Konfusi</h2>
            <p className="section-subtitle">Prediksi Model 3</p>
          </div>
        </div>

        <ConfusionMatrix
          matrix={model_3.confusion_matrix}
          labels={metadata.classes}
        />
      </div>

      {/* Metrik Per Kelas */}
      <div className="col-span-6 card">
        <div className="section-header">
          <div className="section-icon section-icon-purple">
            <Target size={18} />
          </div>
          <div>
            <h2 className="section-title">Performa Per Kelas</h2>
            <p className="section-subtitle">Skor F1 untuk Model 3</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {classMetricsData.map((cls, index) => (
            <div key={cls.name}>
              <div className="flex-between mb-2">
                <span className="text-sm font-medium">{cls.name}</span>
                <span className="text-sm font-bold" style={{ color: cls.color }}>
                  <CountUp end={cls.f1} duration={2} delay={index * 0.15} decimals={1} suffix="%" />
                </span>
              </div>
              <div className="progress-bar">
                <div
                  className={`progress-fill ${cls.bgClass}`}
                  style={{ width: `${cls.f1}%` }}
                ></div>
              </div>
              <div className="flex gap-4 mt-2 text-xs text-secondary">
                <span>Presisi: {cls.precision}%</span>
                <span>Recall: {cls.recall}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Metrik Optimisasi */}
      <div className="col-span-6 card">
        <div className="section-header">
          <div className="section-icon" style={{ background: '#059669' }}>
            <Cpu size={18} />
          </div>
          <div>
            <h2 className="section-title">Metrik Optimisasi</h2>
            <p className="section-subtitle">Peningkatan efisiensi sistem</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="metric-item">
            <div>
              <p className="metric-label">Jumlah Fitur</p>
              <p className="text-lg font-bold mt-1">
                <CountUp end={40} duration={2} /> fitur
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="badge badge-success">Dikurangi 55%</span>
              <p className="text-xs text-muted mt-1">dari 88 fitur</p>
            </div>
          </div>

          <div className="metric-item">
            <div>
              <p className="metric-label">Level GLCM</p>
              <p className="text-lg font-bold mt-1">
                <CountUp end={64} duration={2} /> level
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="badge badge-success">Dikurangi 75%</span>
              <p className="text-xs text-muted mt-1">dari 256 level</p>
            </div>
          </div>

          <div className="metric-item">
            <div>
              <p className="metric-label">Kecepatan Proses</p>
              <p className="text-lg font-bold text-success mt-1">
                ~<CountUp end={4} duration={2} />x Lebih Cepat
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="badge badge-success">
                <Zap size={10} /> Teroptimasi
              </span>
            </div>
          </div>

          <div className="metric-item">
            <div>
              <p className="metric-label">Fungsi Kernel</p>
              <p className="text-base font-semibold mono mt-1">RBF (Gaussian)</p>
            </div>
            <span className="badge badge-blue">SVM</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
