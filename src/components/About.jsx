import React from 'react';
import {
    BookOpen,
    Target,
    Cpu,
    BarChart3,
    Leaf,
    Camera,
    Palette,
    Grid3X3,
    Layers,
    AlertTriangle,
    CheckCircle
} from 'lucide-react';

const About = () => {
    return (
        <div className="dashboard-grid">
            {/* Header */}
            <div className="col-span-12">
                <div className="section-header">
                    <div className="section-icon section-icon-blue">
                        <BookOpen size={18} />
                    </div>
                    <div>
                        <h2 className="section-title">Tentang Penelitian</h2>
                        <p className="section-subtitle">Konteks dan latar belakang jurnal yang direview</p>
                    </div>
                </div>
            </div>

            {/* Tujuan Utama */}
            <div className="col-span-12 card" style={{ background: 'var(--accent-blue-bg)', borderLeft: '4px solid var(--accent-blue)' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div className="section-icon section-icon-blue" style={{ flexShrink: 0 }}>
                        <Target size={18} />
                    </div>
                    <div>
                        <h3 className="font-bold mb-2">Tujuan Penelitian</h3>
                        <p className="text-secondary text-sm" style={{ lineHeight: 1.7 }}>
                            Menerapkan konsep <strong>Image Processing</strong> dan <strong>Machine Learning</strong> untuk
                            membantu petani mengenali penyakit tanaman padi secara otomatis dan menentukan pemilihan pestisida yang tepat.
                            Sistem ini mengatasi masalah kurangnya pemantauan berkelanjutan dan kebingungan petani dalam membedakan gejala penyakit.
                        </p>
                    </div>
                </div>
            </div>

            {/* Jenis Penyakit */}
            <div className="col-span-12">
                <h3 className="font-bold mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Leaf size={18} style={{ color: 'var(--accent-teal)' }} />
                    3 Jenis Penyakit yang Diklasifikasi
                </h3>
                <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                    <div className="card card-accent-blue">
                        <h4 className="font-bold mb-2" style={{ color: '#2563eb' }}>Bacterial Leaf Blight (BLB)</h4>
                        <p className="text-sm text-secondary">Hawar Daun Bakteri</p>
                        <p className="text-xs text-muted mt-2">
                            Lesi memanjang, berwarna kuning hingga putih
                        </p>
                    </div>
                    <div className="card card-accent-purple">
                        <h4 className="font-bold mb-2" style={{ color: '#7c3aed' }}>Brown Spot (BS)</h4>
                        <p className="text-sm text-secondary">Bercak Coklat</p>
                        <p className="text-xs text-muted mt-2">
                            Bintik bulat hingga oval, berwarna coklat kemerahan hingga coklat tua
                        </p>
                    </div>
                    <div className="card card-accent-teal">
                        <h4 className="font-bold mb-2" style={{ color: '#0d9488' }}>Leaf Smut (LS)</h4>
                        <p className="text-sm text-secondary">Jamur Daun</p>
                        <p className="text-xs text-muted mt-2">
                            Bintik kecil tidak seragam, coklat kemerahan tersebar di seluruh daun
                        </p>
                    </div>
                </div>
            </div>

            {/* Pipeline Metodologi */}
            <div className="col-span-12 card">
                <div className="section-header">
                    <div className="section-icon" style={{ background: '#059669' }}>
                        <Cpu size={18} />
                    </div>
                    <div>
                        <h2 className="section-title">Pipeline Metodologi</h2>
                        <p className="section-subtitle">Alur proses sistem klasifikasi</p>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {/* Step 1 */}
                    <div className="metric-item" style={{ alignItems: 'flex-start', gap: '1rem' }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            background: 'var(--accent-blue)',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            flexShrink: 0
                        }}>1</div>
                        <div>
                            <p className="font-bold text-sm">Akuisisi Gambar</p>
                            <p className="text-xs text-secondary mt-1">
                                120 gambar daun padi terinfeksi (40 per penyakit) diambil dengan kamera digital pada latar belakang putih
                            </p>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="metric-item" style={{ alignItems: 'flex-start', gap: '1rem' }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            background: 'var(--accent-purple)',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            flexShrink: 0
                        }}>2</div>
                        <div>
                            <p className="font-bold text-sm">Pre-processing</p>
                            <p className="text-xs text-secondary mt-1">
                                Konversi ke HSV, penghapusan latar belakang putih menggunakan komponen Saturasi (S), dan resize gambar
                            </p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="metric-item" style={{ alignItems: 'flex-start', gap: '1rem' }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            background: 'var(--accent-teal)',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            flexShrink: 0
                        }}>3</div>
                        <div>
                            <p className="font-bold text-sm">Segmentasi Penyakit</p>
                            <p className="text-xs text-secondary mt-1">
                                K-means clustering pada komponen Hue (H) untuk memisahkan area sehat dan terinfeksi. Akurasi segmentasi: 96.71%
                            </p>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="metric-item" style={{ alignItems: 'flex-start', gap: '1rem' }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            background: '#f59e0b',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            flexShrink: 0
                        }}>4</div>
                        <div>
                            <p className="font-bold text-sm">Ekstraksi Fitur</p>
                            <p className="text-xs text-secondary mt-1">
                                88 fitur diekstrak: Warna (mean/std RGB, HSV, LAB), Bentuk (area, jumlah spot), Tekstur (GLCM: contrast, correlation, dll)
                            </p>
                        </div>
                    </div>

                    {/* Step 5 */}
                    <div className="metric-item" style={{ alignItems: 'flex-start', gap: '1rem' }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            background: '#dc2626',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            flexShrink: 0
                        }}>5</div>
                        <div>
                            <p className="font-bold text-sm">Klasifikasi SVM</p>
                            <p className="text-xs text-secondary mt-1">
                                Support Vector Machine dengan kernel Gaussian (RBF) untuk klasifikasi multi-kelas
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Temuan Jurnal Asli */}
            <div className="col-span-6 card">
                <div className="section-header">
                    <div className="section-icon" style={{ background: '#64748b' }}>
                        <BarChart3 size={18} />
                    </div>
                    <div>
                        <h2 className="section-title">Temuan Jurnal Asli</h2>
                        <p className="section-subtitle">Hasil penelitian sebelumnya</p>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div className="metric-item">
                        <span className="text-sm">Akurasi Training</span>
                        <span className="font-bold">93.33%</span>
                    </div>
                    <div className="metric-item">
                        <span className="text-sm">Akurasi Testing</span>
                        <span className="font-bold" style={{ color: 'var(--warning)' }}>73.33%</span>
                    </div>
                    <div className="metric-item">
                        <span className="text-sm">Total Fitur</span>
                        <span className="font-bold">88 fitur</span>
                    </div>
                    <div className="metric-item">
                        <span className="text-sm">Akurasi Segmentasi</span>
                        <span className="font-bold text-success">96.71%</span>
                    </div>
                </div>
            </div>

            {/* Kelemahan yang Ditemukan */}
            <div className="col-span-6 card" style={{ borderLeft: '4px solid var(--danger)' }}>
                <div className="section-header">
                    <div className="section-icon" style={{ background: 'var(--danger)' }}>
                        <AlertTriangle size={18} />
                    </div>
                    <div>
                        <h2 className="section-title">Kelemahan Jurnal Asli</h2>
                        <p className="section-subtitle">Masalah yang kami perbaiki</p>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ padding: '1rem', background: 'var(--danger-bg)', borderRadius: '8px' }}>
                        <p className="font-bold text-sm text-danger mb-1">Akurasi Leaf Smut Rendah</p>
                        <p className="text-xs text-secondary">
                            Hanya 40% akurasi untuk kelas Leaf Smut karena kemiripan warna dengan Brown Spot
                        </p>
                    </div>
                    <div style={{ padding: '1rem', background: 'var(--danger-bg)', borderRadius: '8px' }}>
                        <p className="font-bold text-sm text-danger mb-1">Fitur Redundan</p>
                        <p className="text-xs text-secondary">
                            88 fitur terlalu banyak, banyak yang redundan dan menyebabkan overfitting
                        </p>
                    </div>
                    <div style={{ padding: '1rem', background: 'var(--danger-bg)', borderRadius: '8px' }}>
                        <p className="font-bold text-sm text-danger mb-1">Gap Training-Testing Besar</p>
                        <p className="text-xs text-secondary">
                            Selisih 20% antara akurasi training (93%) dan testing (73%) menunjukkan overfitting
                        </p>
                    </div>
                </div>
            </div>

            {/* Perbaikan Kami */}
            <div className="col-span-12 card" style={{ background: 'var(--success-bg)', borderLeft: '4px solid var(--success)' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div className="section-icon" style={{ background: 'var(--success)', flexShrink: 0 }}>
                        <CheckCircle size={18} />
                    </div>
                    <div>
                        <h3 className="font-bold mb-2" style={{ color: '#166534' }}>Perbaikan yang Kami Lakukan</h3>
                        <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1rem' }}>
                            <div>
                                <p className="font-bold text-sm" style={{ color: '#166534' }}>Reduksi Fitur</p>
                                <p className="text-xs" style={{ color: '#15803d' }}>
                                    88 → 40 fitur (hanya GLCM Grayscale)
                                </p>
                            </div>
                            <div>
                                <p className="font-bold text-sm" style={{ color: '#166534' }}>Optimasi GLCM</p>
                                <p className="text-xs" style={{ color: '#15803d' }}>
                                    256 → 64 level untuk efisiensi
                                </p>
                            </div>
                            <div>
                                <p className="font-bold text-sm" style={{ color: '#166534' }}>Hasil Akhir</p>
                                <p className="text-xs" style={{ color: '#15803d' }}>
                                    73.33% → 91.67% akurasi (+18.34%)
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
