import React from 'react';
import { Leaf, Cpu, BarChart3 } from 'lucide-react';

const IntroScreen = ({ onComplete }) => {
    return (
        <div className="intro-screen">
            <div className="intro-content">
                {/* Logo animasi */}
                <div className="intro-logo">
                    <div className="intro-logo-ring intro-ring-1"></div>
                    <div className="intro-logo-ring intro-ring-2"></div>
                    <div className="intro-logo-icon">
                        <Leaf size={40} />
                    </div>
                </div>

                {/* Teks utama */}
                <h1 className="intro-title">Penyakit pada Padi</h1>

                <p className="intro-subtitle">Sistem Klasifikasi Berbasis Visi Komputer</p>

                {/* Fitur highlights */}
                <div className="intro-features">
                    <div className="intro-feature">
                        <Cpu size={16} />
                        <span>GLCM + SVM</span>
                    </div>
                    <div className="intro-feature-divider"></div>
                    <div className="intro-feature">
                        <BarChart3 size={16} />
                        <span>91.67% Akurasi</span>
                    </div>
                </div>

                {/* Tombol masuk */}
                <button className="intro-button" onClick={onComplete}>
                    Masuk ke Dashboard
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Credits */}
                <p className="intro-credit">
                    Klasifikasi Penyakit Daun Padi Menggunakan SVM
                </p>
            </div>
        </div>
    );
};

export default IntroScreen;
