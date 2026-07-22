import React, { useState } from 'react';
import { X, Save, Key, Sliders, Database, Link as LinkIcon, Copy, Check } from 'lucide-react';

export default function SettingsModal({ settings, onSave, onClose }) {
  const [form, setForm] = useState({ ...settings });
  const [activeTab, setActiveTab] = useState('weights');
  const [copied, setCopied] = useState(false);

  const handleWeightChange = (key, val) => {
    const num = Math.max(0, Number(val) || 0);
    setForm(prev => ({
      ...prev,
      weights: { ...prev.weights, [key]: num }
    }));
  };

  const handleGradeScaleChange = (index, field, val) => {
    const newScale = [...form.gradeScale];
    newScale[index] = { ...newScale[index], [field]: field === 'min' ? Number(val) : val };
    setForm(prev => ({ ...prev, gradeScale: newScale }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  const totalWeight = Object.values(form.weights).reduce((a, b) => a + b, 0);

  const gasSnippetCode = `// โค้ด Google Apps Script สำหรับนำไปวางใน Google Sheet (เก็บคะแนน.gsheet)
function doGet(e) {
  var action = e.parameter.action;
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getValues();
  
  if (action === 'getStudents') {
    var students = [];
    for (var i = 1; i < data.length; i++) {
      students.push({
        id: String(data[i][0]),
        prefix: data[i][1] || '',
        firstName: data[i][2] || '',
        lastName: data[i][3] || '',
        classRoom: String(data[i][4] || ''),
        number: String(data[i][5] || ''),
        preMidterm: Number(data[i][6]) || 0,
        midterm: Number(data[i][7]) || 0,
        postMidterm: Number(data[i][8]) || 0,
        final: Number(data[i][9]) || 0
      });
    }
    return ContentService.createTextOutput(JSON.stringify({ status: 'success', data: students }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: 'Invalid Action' }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

  const copySnippet = () => {
    navigator.clipboard.writeText(gasSnippetCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay">
      <div className="glass-card modal-card">
        <div className="modal-header">
          <h2 style={{ fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sliders size={20} color="var(--accent-primary)" />
            ตั้งค่าระบบและสัดส่วนคะแนน
          </h2>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Modal Sub-Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
          <button
            className={`mode-btn ${activeTab === 'weights' ? 'active' : ''}`}
            onClick={() => setActiveTab('weights')}
          >
            สัดส่วนคะแนน
          </button>
          <button
            className={`mode-btn ${activeTab === 'scale' ? 'active' : ''}`}
            onClick={() => setActiveTab('scale')}
          >
            เกณฑ์ตัดเกรด
          </button>
          <button
            className={`mode-btn ${activeTab === 'general' ? 'active' : ''}`}
            onClick={() => setActiveTab('general')}
          >
            ข้อมูลทั่วไป & PIN
          </button>
          <button
            className={`mode-btn ${activeTab === 'api' ? 'active' : ''}`}
            onClick={() => setActiveTab('api')}
          >
            เชื่อมต่อ Apps Script
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Tab 1: Weight Settings */}
          {activeTab === 'weights' && (
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                กำหนดสัดส่วนคะแนนเต็มในแต่ละหมวดหมู่ (ผลรวมควรเท่ากับ 100 คะแนน)
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>1. คะแนนเก็บก่อนกลางภาค:</label>
                  <input
                    type="number"
                    className="search-input"
                    value={form.weights.preMidterm}
                    onChange={(e) => handleWeightChange('preMidterm', e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>2. คะแนนสอบกลางภาค:</label>
                  <input
                    type="number"
                    className="search-input"
                    value={form.weights.midterm}
                    onChange={(e) => handleWeightChange('midterm', e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>3. คะแนนเก็บหลังกลางภาค:</label>
                  <input
                    type="number"
                    className="search-input"
                    value={form.weights.postMidterm}
                    onChange={(e) => handleWeightChange('postMidterm', e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>4. คะแนนสอบปลายภาค:</label>
                  <input
                    type="number"
                    className="search-input"
                    value={form.weights.final}
                    onChange={(e) => handleWeightChange('final', e.target.value)}
                  />
                </div>
              </div>

              <div style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', background: totalWeight === 100 ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)', color: totalWeight === 100 ? 'var(--accent-emerald)' : 'var(--accent-rose)', fontWeight: 'bold' }}>
                รวมคะแนนเต็มทั้ง 4 หมวด: {totalWeight} / 100 คะแนน {totalWeight !== 100 && '(กรุณาปรับให้รวมได้ 100)'}
              </div>
            </div>
          )}

          {/* Tab 2: Grade Scale Thresholds */}
          {activeTab === 'scale' && (
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                ปรับช่วงเกณฑ์คะแนนขั้นต่ำสำหรับแต่ละระดับเกรด (0 - 4.0)
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '280px', overflowY: 'auto' }}>
                {form.gradeScale.map((tier, idx) => (
                  <div key={tier.grade} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '80px', fontWeight: 'bold', color: tier.color }}>เกรด {tier.grade}</div>
                    <div style={{ flex: 1 }}>
                      <input
                        type="text"
                        className="search-input"
                        placeholder="ความหมายเกรด"
                        value={tier.label}
                        onChange={(e) => handleGradeScaleChange(idx, 'label', e.target.value)}
                        style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}
                      />
                    </div>
                    <div style={{ width: '110px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ขั้นต่ำ:</span>
                      <input
                        type="number"
                        className="search-input"
                        value={tier.min}
                        onChange={(e) => handleGradeScaleChange(idx, 'min', e.target.value)}
                        style={{ padding: '0.4rem 0.5rem', fontSize: '0.85rem', textAlign: 'center' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: General Info & Teacher PIN */}
          {activeTab === 'general' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>ชื่อสถานศึกษา:</label>
                <input
                  type="text"
                  className="search-input"
                  value={form.schoolName}
                  onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>ชื่อรายวิชา:</label>
                <input
                  type="text"
                  className="search-input"
                  value={form.subjectName}
                  onChange={(e) => setForm({ ...form, subjectName: e.target.value })}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>ปีการศึกษา:</label>
                <input
                  type="text"
                  className="search-input"
                  value={form.academicYear}
                  onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>รหัสผ่าน PIN สำหรับครูผู้สอน:</label>
                <input
                  type="password"
                  className="search-input"
                  value={form.teacherPin}
                  onChange={(e) => setForm({ ...form, teacherPin: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* Tab 4: Apps Script Connector */}
          {activeTab === 'api' && (
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                วาง URL ที่ได้จากการ Deploy Web App ของ Google Apps Script เพื่อให้ระบบดึงข้อมูลคะแนนสดจาก Google Sheets
              </p>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>Google Apps Script Web App URL:</label>
                <input
                  type="text"
                  className="search-input"
                  placeholder="https://script.google.com/macros/s/.../exec"
                  value={form.scriptUrl}
                  onChange={(e) => setForm({ ...form, scriptUrl: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>โค้ด Apps Script สำหรับวางใน Google Sheets (`เก็บคะแนน.gsheet`):</span>
                <button type="button" className="btn-secondary" onClick={copySnippet} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                  {copied ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                  {copied ? 'คัดลอกแล้ว!' : 'คัดลอกโค้ด'}
                </button>
              </div>

              <textarea
                readOnly
                rows={6}
                value={gasSnippetCode}
                className="search-input"
                style={{ width: '100%', fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--accent-cyan)' }}
              />
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              ยกเลิก
            </button>
            <button type="submit" className="btn-primary">
              <Save size={16} />
              บันทึกการตั้งค่า
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
