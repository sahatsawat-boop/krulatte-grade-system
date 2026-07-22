import React, { useState } from 'react';
import { Search, Printer, Target, Award, CheckCircle, AlertTriangle, HelpCircle } from 'lucide-react';
import { calculateGrade, calculateTotalScore, calculateTargetScoreNeeded } from '../services/api';
import PrintSlip from './PrintSlip';

export default function StudentView({ students, settings }) {
  const [searchId, setSearchId] = useState('');
  const [activeStudent, setActiveStudent] = useState(null);
  const [targetGrade, setTargetGrade] = useState('4.0');
  const [searchError, setSearchError] = useState('');

  const handleSearch = (e) => {
    e?.preventDefault();
    setSearchError('');
    const query = searchId.trim();
    if (!query) {
      setSearchError('กรุณากรอกรหัสนักเรียน');
      return;
    }

    const found = students.find(s => s.id === query || (s.firstName + ' ' + s.lastName).includes(query));
    if (found) {
      setActiveStudent(found);
      setSearchError('');
    } else {
      setActiveStudent(null);
      setSearchError(`ไม่พบข้อมูลรหัสนักเรียน "${query}" ในระบบ`);
    }
  };

  const handleQuickTagClick = (id) => {
    setSearchId(id);
    const found = students.find(s => s.id === id);
    if (found) {
      setActiveStudent(found);
      setSearchError('');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const totalScore = activeStudent ? calculateTotalScore(activeStudent) : 0;
  const gradeInfo = activeStudent ? calculateGrade(totalScore, settings.gradeScale) : null;
  const targetAdvisor = activeStudent ? calculateTargetScoreNeeded(activeStudent, targetGrade, settings) : null;

  return (
    <div>
      {/* Student Lookup Search Card */}
      <div className="glass-card search-card no-print">
        <h1 className="search-title">🎓 ระบบดูคะแนนนักเรียน</h1>
        <p className="search-desc">
          กรอกรหัสนักเรียนเพื่อตรวจสอบคะแนนเก็บ คะแนนสอบ และเกรดประจำวิชา
        </p>

        <form onSubmit={handleSearch} className="search-input-group">
          <input
            type="text"
            className="search-input"
            placeholder="กรอกรหัสนักเรียน (เช่น 66001)"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />
          <button type="submit" className="btn-primary">
            <Search size={18} />
            ค้นหา
          </button>
        </form>

        {searchError && (
          <div style={{ color: 'var(--accent-rose)', marginTop: '1rem', fontWeight: '500' }}>
            {searchError}
          </div>
        )}

        {/* Quick Tag Recommendations for Demo */}
        <div className="quick-tags">
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ตัวอย่างรหัสทดลองกด:</span>
          {students.slice(0, 5).map(s => (
            <button
              key={s.id}
              className="tag-badge"
              onClick={() => handleQuickTagClick(s.id)}
            >
              {s.id} ({s.firstName})
            </button>
          ))}
        </div>
      </div>

      {/* Student Results Dashboard */}
      {activeStudent && (
        <div className="student-dashboard">
          {/* Print Slip Component (Hidden on screen, visible on print) */}
          <PrintSlip student={activeStudent} settings={settings} />

          {/* Profile Header */}
          <div className="glass-card student-profile-header no-print">
            <div className="student-info-meta">
              <h2>{activeStudent.prefix}{activeStudent.firstName} {activeStudent.lastName}</h2>
              <div className="student-sub-info">
                <span><strong>รหัสนักเรียน:</strong> {activeStudent.id}</span>
                <span>•</span>
                <span><strong>ระดับชั้น:</strong> {activeStudent.classRoom}</span>
                <span>•</span>
                <span><strong>เลขที่:</strong> {activeStudent.number}</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {/* Grade Badge */}
              <div className={`grade-badge-huge ${gradeInfo.badgeClass}`}>
                <div className="grade-val">{gradeInfo.grade}</div>
                <div className="grade-lbl">{gradeInfo.label}</div>
              </div>

              {/* Print PDF Button */}
              <button className="btn-secondary" onClick={handlePrint} title="พิมพ์ใบแจ้งผลคะแนนหรือบันทึกเป็น PDF">
                <Printer size={18} />
                พิมพ์ / บันทึก PDF
              </button>
            </div>
          </div>

          {/* 4 Score Breakdown Cards */}
          <div className="scores-grid no-print">
            {/* 1. Pre-midterm */}
            <div className="glass-card score-card">
              <div className="score-title">1. คะแนนเก็บก่อนกลางภาค</div>
              <div className="score-val-row">
                <span className="score-big">{activeStudent.preMidterm}</span>
                <span className="score-max">/ {settings.weights.preMidterm}</span>
              </div>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${(activeStudent.preMidterm / settings.weights.preMidterm) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* 2. Midterm */}
            <div className="glass-card score-card">
              <div className="score-title">2. คะแนนสอบกลางภาค</div>
              <div className="score-val-row">
                <span className="score-big">{activeStudent.midterm}</span>
                <span className="score-max">/ {settings.weights.midterm}</span>
              </div>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${(activeStudent.midterm / settings.weights.midterm) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* 3. Post-midterm */}
            <div className="glass-card score-card">
              <div className="score-title">3. คะแนนเก็บหลังกลางภาค</div>
              <div className="score-val-row">
                <span className="score-big">{activeStudent.postMidterm}</span>
                <span className="score-max">/ {settings.weights.postMidterm}</span>
              </div>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${(activeStudent.postMidterm / settings.weights.postMidterm) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* 4. Final */}
            <div className="glass-card score-card">
              <div className="score-title">4. คะแนนสอบปลายภาค</div>
              <div className="score-val-row">
                <span className="score-big">{activeStudent.final}</span>
                <span className="score-max">/ {settings.weights.final}</span>
              </div>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${(activeStudent.final / settings.weights.final) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Grade Target Advisor */}
          <div className="glass-card target-advisor-card no-print">
            <div className="advisor-header">
              <div className="advisor-icon">
                <Target size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>🎯 ระบบช่วยวางแผนเป้าหมายเกรด (Grade Target Advisor)</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  คำนวณคะแนนสอบปลายภาคที่ต้องทำเพิ่มเติมเพื่อคว้าเกรดเป้าหมาย
                </p>
              </div>
            </div>

            <div className="target-select-row">
              <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>เลือกเกรดที่ตั้งเป้าหมาย:</label>
              <select
                className="select-box"
                value={targetGrade}
                onChange={(e) => setTargetGrade(e.target.value)}
              >
                {settings.gradeScale.map(tier => (
                  <option key={tier.grade} value={tier.grade}>
                    เกรด {tier.grade} ({tier.label} - ขั้นต่ำ {tier.min} คะแนน)
                  </option>
                ))}
              </select>
            </div>

            {targetAdvisor && (
              <div className="advisor-status-box" style={{
                borderColor: targetAdvisor.status === 'achieved' ? 'var(--accent-emerald)' : 
                             targetAdvisor.status === 'possible' ? 'var(--accent-amber)' : 'var(--accent-rose)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 
                  targetAdvisor.status === 'achieved' ? 'var(--accent-emerald)' : 
                  targetAdvisor.status === 'possible' ? 'var(--accent-amber)' : 'var(--accent-rose)'
                }}>
                  {targetAdvisor.status === 'achieved' && <CheckCircle size={18} />}
                  {targetAdvisor.status === 'possible' && <Award size={18} />}
                  {targetAdvisor.status === 'impossible' && <AlertTriangle size={18} />}
                  <strong>{targetAdvisor.text}</strong>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  คะแนนสะสมก่อนสอบปลายภาคของคุณคือ: <strong>{activeStudent.preMidterm + activeStudent.midterm + activeStudent.postMidterm}</strong> / {settings.weights.preMidterm + settings.weights.midterm + settings.weights.postMidterm} คะแนน
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
