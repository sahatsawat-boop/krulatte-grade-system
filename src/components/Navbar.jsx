import React from 'react';
import { GradCap, Sun, Moon, Settings, User, ShieldCheck } from 'lucide-react';

export default function Navbar({ activeMode, setActiveMode, theme, toggleTheme, onOpenSettings, schoolName }) {
  return (
    <header className="navbar no-print">
      <div className="nav-brand">
        <div className="brand-icon">
          <GradCap size={24} />
        </div>
        <div>
          <div className="brand-title">{schoolName || "โรงเรียนธัญบุรี"}</div>
          <div className="brand-subtitle">ระบบตรวจสอบคะแนน & ตัดเกรดประจำวิชา</div>
        </div>
      </div>

      <div className="nav-controls">
        {/* Mode Switcher: Student vs Teacher */}
        <div className="mode-switcher">
          <button
            className={`mode-btn ${activeMode === 'student' ? 'active' : ''}`}
            onClick={() => setActiveMode('student')}
          >
            <User size={16} />
            นักเรียน
          </button>
          <button
            className={`mode-btn ${activeMode === 'teacher' ? 'active' : ''}`}
            onClick={() => setActiveMode('teacher')}
          >
            <ShieldCheck size={16} />
            ครูผู้สอน
          </button>
        </div>

        {/* Theme Switcher Button */}
        <button
          className="icon-btn"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'เปลี่ยนเป็นธีมสว่าง (Light Mode)' : 'เปลี่ยนเป็นธีมมืด (Dark Mode)'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Settings Button */}
        <button
          className="icon-btn"
          onClick={onOpenSettings}
          title="ตั้งค่าระบบ / สัดส่วนคะแนน"
        >
          <Settings size={18} />
        </button>
      </div>
    </header>
  );
}
