import React from 'react';
import { Award, RefreshCw, Star, TrendingUp } from 'lucide-react';

const ResultScreen = ({ score, total, onRestart }) => {
  // Determine Manager Style based on score percentage
  const percentage = (score / total) * 100;
  
  let styleTitle = "";
  let styleDesc = "";
  let Icon = Star;

  if (percentage >= 80) {
    styleTitle = "Communication Pro";
    styleDesc = "Tuyệt vời! Bạn có kỹ năng thấu cảm và giải quyết xung đột xuất sắc. Bạn biết cách lắng nghe và cân bằng giữa hiệu suất và sự thoải mái của nhân viên.";
    Icon = Award;
  } else if (percentage >= 50) {
    styleTitle = "Emerging Gen Z Leader";
    styleDesc = "Khá tốt! Bạn đang dần thấu hiểu Gen Z. Hãy chú ý hơn vào việc lắng nghe và giải thích lý do (the 'Why') thay vì chỉ đưa ra giải pháp.";
    Icon = TrendingUp;
  } else {
    styleTitle = "Traditional Boss";
    styleDesc = "Bạn có xu hướng quản lý theo phong cách truyền thống. Hãy thử cởi mở hơn, áp dụng mô hình SBI và tăng cường feedback liên tục nhé!";
    Icon = Star;
  }

  return (
    <div className="screen animate-fade-in" style={{ padding: '1rem' }}>
      <div className="results-container glass" style={{ padding: '2rem', borderRadius: '16px', width: '100%' }}>
        <h2 style={{ color: 'white', fontSize: '2rem' }}>Kết Quả</h2>
        
        <div className="score-circle">
          <span className="score-number">{score}/{total}</span>
          <span className="score-label">Điểm số</span>
        </div>

        <div className="badge-card animate-pop" style={{ animationDelay: '0.3s' }}>
          <div className="badge-icon">
            <Icon size={40} color="var(--secondary)" />
          </div>
          <h3 className="badge-title">{styleTitle}</h3>
          <p className="badge-desc">{styleDesc}</p>
        </div>

        <div style={{ marginTop: '1rem', width: '100%' }}>
          <p style={{ color: 'var(--accent)', fontWeight: 'bold', marginBottom: '1.5rem' }}>
            "Conflict giảm khi communication tăng."
          </p>
          <button className="btn-primary" onClick={onRestart} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <RefreshCw size={20} />
            Chơi Lại
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
