import React from 'react';
import { Users, Zap, MessageCircle } from 'lucide-react';

const WelcomeScreen = ({ onStart }) => {
  return (
    <div className="screen welcome-hero animate-fade-in">
      <div className="glass" style={{ padding: '2rem', borderRadius: '16px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Users size={32} color="var(--primary)" />
          <Zap size={32} color="var(--secondary)" />
          <MessageCircle size={32} color="var(--accent)" />
        </div>
        
        <h1 className="title-gradient">Giải Quyết Xung Đột</h1>
        <h2 style={{ color: 'white', marginBottom: '1rem' }}>Sếp & Gen Z</h2>
        
        <p className="welcome-subtitle" style={{ marginBottom: '2rem' }}>
          Khám phá phong cách quản lý của bạn qua 9 tình huống thực tế. 
          Hiểu Gen Z, giao tiếp hiệu quả, và giải quyết xung đột!
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left', marginBottom: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ color: 'var(--accent)' }}>✓</span> 9 câu hỏi tương tác
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ color: 'var(--accent)' }}>✓</span> Tối đa 20s/câu
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ color: 'var(--accent)' }}>✓</span> Khám phá "Manager Style" của bạn
          </div>
        </div>

        <button className="btn-primary" onClick={onStart}>
          Bắt Đầu Ngay
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
