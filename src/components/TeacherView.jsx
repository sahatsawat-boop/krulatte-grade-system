import React, { useState } from 'react';
import { Lock, Unlock, Users, Filter, Plus, Save, Download, RefreshCw, BarChart2, CheckCircle2, XCircle } from 'lucide-react';
import { calculateGrade, calculateTotalScore } from '../services/api';

export default function TeacherView({ students, setStudents, settings, onOpenSettings }) {
  const [pinInput, setPinInput] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinError, setPinError] = useState('');
  const [selectedClass, setSelectedClass] = useState('ALL');
  const [searchFilter, setSearchFilter] = useState('');

  // Unlock Teacher Dashboard with PIN
  const handleUnlock = (e) => {
    e.preventDefault();
    if (pinInput === settings.teacherPin) {
      setIsUnlocked(true);
      setPinError('');
    } else {
      setPinError('รหัสผ่าน PIN ไม่ถูกต้อง (รหัสผ่านเริ่มต้นคือ 1234)');
    }
  };

  // Filter students by classroom and search text
  const filteredStudents = students.filter(s => {
    const matchClass = selectedClass === 'ALL' || s.classRoom === selectedClass;
    const matchSearch = searchFilter === '' || 
      s.id.includes(searchFilter) || 
      (s.firstName + ' ' + s.lastName).toLowerCase().includes(searchFilter.toLowerCase());
    return matchClass && matchSearch;
  });

  // Handle Score Inline Change
  const handleScoreChange = (id, field, value) => {
    const numVal = Math.max(0, Number(value) || 0);
    const updated = students.map(s => {
      if (s.id === id) {
        return { ...s, [field]: numVal };
      }
      return s;
    });
    setStudents(updated);
  };

  // Export Table Data to CSV File
  const exportToCSV = () => {
    const headers = ['รหัสนักเรียน', 'คำนำหน้า', 'ชื่อ', 'นามสกุล', 'ชั้น', 'เลขที่', 'ก่อนกลางภาค', 'กลางภาค', 'หลังกลางภาค', 'ปลายภาค', 'รวมคะแนน', 'เกรด'];
    const rows = filteredStudents.map(s => {
      const total = calculateTotalScore(s);
      const grade = calculateGrade(total, settings.gradeScale).grade;
      return [s.id, s.prefix, s.firstName, s.lastName, s.classRoom, s.number, s.preMidterm, s.midterm, s.postMidterm, s.final, total, grade];
    });

    const csvContent = '\uFEFF' + [headers, ...rows].map(e => e.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `รายงานคะแนน_${selectedClass}_โรงเรียนธัญบุรี.csv`;
    link.click();
  };

  // Calculate Statistics
  const totalCount = filteredStudents.length;
  const totals = filteredStudents.map(s => calculateTotalScore(s));
  const avgScore = totalCount > 0 ? (totals.reduce((a, b) => a + b, 0) / totalCount).toFixed(1) : 0;
  const maxScore = totalCount > 0 ? Math.max(...totals) : 0;
  const minScore = totalCount > 0 ? Math.min(...totals) : 0;
  const passCount = filteredStudents.filter(s => calculateTotalScore(s) >= 50).length;
  const passRate = totalCount > 0 ? ((passCount / totalCount) * 100).toFixed(0) : 0;

  // Grade Distribution Counts
  const gradeCounts = {};
  settings.gradeScale.forEach(tier => { gradeCounts[tier.grade] = 0; });
  filteredStudents.forEach(s => {
    const g = calculateGrade(calculateTotalScore(s), settings.gradeScale).grade;
    if (gradeCounts[g] !== undefined) gradeCounts[g]++;
  });

  // Unique Classrooms
  const classList = Array.from(new Set(students.map(s => s.classRoom))).sort();

  if (!isUnlocked) {
    return (
      <div className="glass-card search-card" style={{ maxWidth: '450px' }}>
        <div className="brand-icon" style={{ margin: '0 auto 1.25rem auto', width: '54px', height: '54px' }}>
          <Lock size={28} />
        </div>
        <h2 className="search-title">เข้าสู่ระบบครูผู้สอน</h2>
        <p className="search-desc">กรอกรหัส PIN เพื่อเข้าถึงระบบจัดการคะแนนและตัดเกรด</p>

        <form onSubmit={handleUnlock} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="password"
            className="search-input"
            placeholder="กรอกรหัสผ่าน PIN (เริ่มต้น: 1234)"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            autoFocus
          />
          {pinError && <div style={{ color: 'var(--accent-rose)', fontSize: '0.875rem' }}>{pinError}</div>}
          <button type="submit" className="btn-primary" style={{ justifyCenter: 'center', width: '100%' }}>
            <Unlock size={18} />
            ปลดล็อกระบบ
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      {/* Dashboard Top Control Header */}
      <div className="teacher-header">
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={22} color="var(--accent-primary)" />
            ระบบจัดการคะแนนและตัดเกรดครูผู้สอน
          </h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            แก้ไขคะแนนนักเรียน, คำนวณเกรดอัตโนมัติ, และซิงค์ข้อมูลกับ Google Sheet
          </p>
        </div>

        <div className="class-filter-bar">
          <button className="btn-secondary" onClick={exportToCSV}>
            <Download size={16} />
            ส่งออก CSV
          </button>
          <button className="btn-secondary" onClick={onOpenSettings}>
            <RefreshCw size={16} />
            ตั้งค่า / ซิงค์ Sheets
          </button>
        </div>
      </div>

      {/* Class Statistics Summary Cards */}
      <div className="scores-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="glass-card score-card">
          <div className="score-title">จำนวนนักเรียนทั้งหมด</div>
          <div className="score-big">{totalCount} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>คน</span></div>
        </div>
        <div className="glass-card score-card">
          <div className="score-title">คะแนนเฉลี่ยคลาส (Mean)</div>
          <div className="score-big">{avgScore} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ 100</span></div>
        </div>
        <div className="glass-card score-card">
          <div className="score-title">คะแนนสูงสุด / ต่ำสุด</div>
          <div className="score-big">{maxScore} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {minScore}</span></div>
        </div>
        <div className="glass-card score-card">
          <div className="score-title">อัตราการผ่านเกณฑ์ (Pass Rate)</div>
          <div className="score-big" style={{ color: 'var(--accent-emerald)' }}>{passRate}%</div>
        </div>
      </div>

      {/* Visual Grade Distribution Bar Chart */}
      <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <BarChart2 size={18} color="var(--accent-cyan)" />
          แผนภูมิแสดงการกระจายตัวของเกรดในคลาส (Grade Distribution)
        </h3>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', height: '140px', paddingTop: '1rem', borderBottom: '1px solid var(--border-color)' }}>
          {settings.gradeScale.map(tier => {
            const count = gradeCounts[tier.grade] || 0;
            const heightPercent = totalCount > 0 ? (count / totalCount) * 100 : 0;
            return (
              <div key={tier.grade} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '4px', color: tier.color }}>{count}</div>
                <div
                  style={{
                    width: '80%',
                    height: `${Math.max(heightPercent, 6)}%`,
                    backgroundColor: tier.color,
                    borderRadius: '4px 4px 0 0',
                    transition: 'height 0.4s ease',
                    opacity: 0.85
                  }}
                ></div>
                <div style={{ fontSize: '0.75rem', fontWeight: '600', marginTop: '6px' }}>เกรด {tier.grade}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-card" style={{ padding: '1rem 1.5rem', marginBottom: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Filter size={16} color="var(--text-secondary)" />
            <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>เลือกห้องเรียน:</label>
            <select
              className="select-box"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="ALL">ทุกห้องเรียน (รวมทั้งหมด)</option>
              {classList.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <input
            type="text"
            className="search-input"
            placeholder="ค้นหาชื่อ หรือ รหัสนักเรียน..."
            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', width: '220px' }}
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
          />
        </div>

        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          แสดง <strong>{filteredStudents.length}</strong> จาก {students.length} คน
        </div>
      </div>

      {/* Interactive Gradebook Table */}
      <div className="table-responsive">
        <table className="grade-table">
          <thead>
            <tr>
              <th>รหัส</th>
              <th>ชื่อ-นามสกุล</th>
              <th>ห้อง</th>
              <th>เลขที่</th>
              <th>ก่อนกลางภาค ({settings.weights.preMidterm})</th>
              <th>กลางภาค ({settings.weights.midterm})</th>
              <th>หลังกลางภาค ({settings.weights.postMidterm})</th>
              <th>ปลายภาค ({settings.weights.final})</th>
              <th>รวม (100)</th>
              <th>เกรด</th>
              <th>สถานะ</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(s => {
              const total = calculateTotalScore(s);
              const gradeInfo = calculateGrade(total, settings.gradeScale);
              const isPass = total >= 50;

              return (
                <tr key={s.id}>
                  <td style={{ fontWeight: '600' }}>{s.id}</td>
                  <td>{s.prefix}{s.firstName} {s.lastName}</td>
                  <td>{s.classRoom}</td>
                  <td>{s.number}</td>

                  {/* Inline Score Editors */}
                  <td>
                    <input
                      type="number"
                      className="score-edit-input"
                      value={s.preMidterm}
                      max={settings.weights.preMidterm}
                      min={0}
                      onChange={(e) => handleScoreChange(s.id, 'preMidterm', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="score-edit-input"
                      value={s.midterm}
                      max={settings.weights.midterm}
                      min={0}
                      onChange={(e) => handleScoreChange(s.id, 'midterm', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="score-edit-input"
                      value={s.postMidterm}
                      max={settings.weights.postMidterm}
                      min={0}
                      onChange={(e) => handleScoreChange(s.id, 'postMidterm', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="score-edit-input"
                      value={s.final}
                      max={settings.weights.final}
                      min={0}
                      onChange={(e) => handleScoreChange(s.id, 'final', e.target.value)}
                    />
                  </td>

                  <td style={{ fontWeight: '700', fontSize: '1.05rem' }}>{total}</td>
                  <td>
                    <span className={`tag-badge ${gradeInfo.badgeClass}`} style={{ fontWeight: 'bold' }}>
                      {gradeInfo.grade}
                    </span>
                  </td>
                  <td>
                    {isPass ? (
                      <span style={{ color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}>
                        <CheckCircle2 size={14} /> ผ่าน
                      </span>
                    ) : (
                      <span style={{ color: 'var(--accent-rose)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}>
                        <XCircle size={14} /> ไม่ผ่าน
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
