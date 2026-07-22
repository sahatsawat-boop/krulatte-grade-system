import React from 'react';
import { calculateGrade, calculateTotalScore } from '../services/api';

export default function PrintSlip({ student, settings }) {
  if (!student) return null;

  const totalScore = calculateTotalScore(student);
  const gradeInfo = calculateGrade(totalScore, settings.gradeScale);

  return (
    <div className="print-only" style={{ padding: '2rem', fontFamily: 'Sarabun, Prompt, sans-serif', color: '#000' }}>
      <div style={{ textAlign: 'center', borderBottom: '2px solid #000', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', margin: 0 }}>{settings.schoolName || "โรงเรียนธัญบุรี"}</h1>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 'normal', margin: '4px 0' }}>ใบรายงานผลการเรียนและคะแนนเก็บประจำวิชา</h2>
        <p style={{ fontSize: '0.95rem', margin: 0 }}>
          ภาคเรียนที่ 1 ปีการศึกษา {settings.academicYear || "2569"} | รายวิชา: {settings.subjectName}
        </p>
      </div>

      {/* Student Personal Info */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', fontSize: '1.05rem' }}>
        <div><strong>ชื่อ-นามสกุล:</strong> {student.prefix}{student.firstName} {student.lastName}</div>
        <div><strong>รหัสนักเรียน:</strong> {student.id}</div>
        <div><strong>ระดับชั้น:</strong> {student.classRoom}</div>
        <div><strong>เลขที่:</strong> {student.number}</div>
      </div>

      {/* Score Breakdown Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f1f5f9', borderBottom: '2px solid #000' }}>
            <th style={{ padding: '8px 12px', border: '1px solid #cbd5e1' }}>หมวดหมู่คะแนน</th>
            <th style={{ padding: '8px 12px', border: '1px solid #cbd5e1', textAlign: 'center' }}>คะแนนเต็ม</th>
            <th style={{ padding: '8px 12px', border: '1px solid #cbd5e1', textAlign: 'center' }}>คะแนนที่ได้</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1' }}>1. คะแนนเก็บก่อนกลางภาค</td>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1', textAlign: 'center' }}>{settings.weights.preMidterm}</td>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1', textAlign: 'center', fontWeight: 'bold' }}>{student.preMidterm}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1' }}>2. คะแนนสอบกลางภาค</td>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1', textAlign: 'center' }}>{settings.weights.midterm}</td>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1', textAlign: 'center', fontWeight: 'bold' }}>{student.midterm}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1' }}>3. คะแนนเก็บหลังกลางภาค</td>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1', textAlign: 'center' }}>{settings.weights.postMidterm}</td>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1', textAlign: 'center', fontWeight: 'bold' }}>{student.postMidterm}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1' }}>4. คะแนนสอบปลายภาค</td>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1', textAlign: 'center' }}>{settings.weights.final}</td>
            <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1', textAlign: 'center', fontWeight: 'bold' }}>{student.final}</td>
          </tr>
          <tr style={{ backgroundColor: '#f8fafc', fontWeight: 'bold' }}>
            <td style={{ padding: '10px 12px', border: '2px solid #000' }}>รวมคะแนนทั้งสิ้น</td>
            <td style={{ padding: '10px 12px', border: '2px solid #000', textAlign: 'center' }}>100</td>
            <td style={{ padding: '10px 12px', border: '2px solid #000', textAlign: 'center', fontSize: '1.2rem', color: '#1e293b' }}>{totalScore}</td>
          </tr>
        </tbody>
      </table>

      {/* Grade Result Summary Box */}
      <div style={{ border: '2px solid #000', padding: '1rem 1.5rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <div style={{ fontSize: '1rem', color: '#475569' }}>ระดับผลการเรียนที่ได้ (Grade)</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 'normal' }}>เกณฑ์ประเมิน: {gradeInfo.label}</div>
        </div>
        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', border: '2px solid #000', padding: '0.2rem 1.5rem', borderRadius: '6px' }}>
          {gradeInfo.grade}
        </div>
      </div>

      {/* Signature Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4rem', textAlign: 'center' }}>
        <div style={{ width: '40%' }}>
          <div style={{ borderBottom: '1px dotted #000', marginBottom: '8px', height: '30px' }}></div>
          <div>(ลงชื่อ)........................................................</div>
          <div style={{ marginTop: '4px' }}>ผู้ปกครองนักเรียน</div>
        </div>
        <div style={{ width: '40%' }}>
          <div style={{ borderBottom: '1px dotted #000', marginBottom: '8px', height: '30px' }}></div>
          <div>(ลงชื่อ)........................................................</div>
          <div style={{ marginTop: '4px' }}>({settings.teacherName})</div>
          <div style={{ fontSize: '0.85rem', color: '#64748b' }}>ครูผู้สอนประจำรายวิชา</div>
        </div>
      </div>
    </div>
  );
}
