import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import StudentView from './components/StudentView';
import TeacherView from './components/TeacherView';
import SettingsModal from './components/SettingsModal';
import { loadStudents, saveStudents, loadSettings, saveSettings, syncWithAppsScript } from './services/api';

export default function App() {
  const [activeMode, setActiveMode] = useState('student'); // 'student' | 'teacher'
  const [theme, setTheme] = useState(() => localStorage.getItem('tb_theme') || 'dark');
  const [students, setStudents] = useState(() => loadStudents());
  const [settings, setSettings] = useState(() => loadSettings());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Sync theme attribute on <html> element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tb_theme', theme);
  }, [theme]);

  // Auto-save students when modified
  useEffect(() => {
    saveStudents(students);
  }, [students]);

  // Auto-save settings when modified
  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  // Attempt Google Apps Script sync if scriptUrl exists
  useEffect(() => {
    if (settings.scriptUrl) {
      syncWithAppsScript(settings.scriptUrl).then(data => {
        if (data) setStudents(data);
      });
    }
  }, [settings.scriptUrl]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
  };

  return (
    <div className="app-container">
      <Navbar
        activeMode={activeMode}
        setActiveMode={setActiveMode}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenSettings={() => setIsSettingsOpen(true)}
        schoolName={settings.schoolName}
      />

      <main className="main-content">
        {activeMode === 'student' ? (
          <StudentView
            students={students}
            settings={settings}
          />
        ) : (
          <TeacherView
            students={students}
            setStudents={setStudents}
            settings={settings}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        )}
      </main>

      {/* Footer info */}
      <footer className="no-print" style={{ textAlign: 'center', padding: '1.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', marginTop: 'auto' }}>
        <div>{settings.schoolName} | ระบบตรวจสอบคะแนนและตัดเกรดประจำวิชา ({settings.subjectName})</div>
        <div style={{ marginTop: '4px', opacity: 0.8 }}>พร้อมใช้งานและเชื่อมต่อกับ Google Classroom & Google Sheets</div>
      </footer>

      {/* Settings Modal */}
      {isSettingsOpen && (
        <SettingsModal
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </div>
  );
}
