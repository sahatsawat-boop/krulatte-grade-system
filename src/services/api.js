// Data Service & Grade Calculation Engine for Thanyaburi School

export const DEFAULT_SETTINGS = {
  teacherPin: "1234",
  scriptUrl: "",
  schoolName: "โรงเรียนธัญบุรี",
  academicYear: "2569",
  subjectName: "เทคโนโลยีและวิทยาการคำนวณ (ว31105)",
  teacherName: "กลุ่มสาระการเรียนรู้วิทยาศาสตร์และเทคโนโลยี",
  weights: {
    preMidterm: 30,  // เก็บก่อนกลางภาค
    midterm: 20,     // สอบกลางภาค
    postMidterm: 20, // เก็บหลังกลางภาค
    final: 30        // สอบปลายภาค
  },
  gradeScale: [
    { grade: "4.0", label: "ดีเยี่ยม", min: 80, color: "#10b981", badgeClass: "grade-4" },
    { grade: "3.5", label: "ดีมาก", min: 75, color: "#3b82f6", badgeClass: "grade-35" },
    { grade: "3.0", label: "ดี", min: 70, color: "#06b6d4", badgeClass: "grade-30" },
    { grade: "2.5", label: "ค่อนข้างดี", min: 65, color: "#8b5cf6", badgeClass: "grade-25" },
    { grade: "2.0", label: "ปานกลาง", min: 60, color: "#f59e0b", badgeClass: "grade-20" },
    { grade: "1.5", label: "พอใช้", min: 55, color: "#d97706", badgeClass: "grade-15" },
    { grade: "1.0", label: "ผ่านเกณฑ์ขั้นต่ำ", min: 50, color: "#f97316", badgeClass: "grade-10" },
    { grade: "0", label: "ต่ำกว่าเกณฑ์", min: 0, color: "#ef4444", badgeClass: "grade-0" }
  ]
};

export const INITIAL_STUDENTS = [
  // ห้อง ม.4/1
  {
    id: "66001",
    prefix: "นาย",
    firstName: "กิตติศักดิ์",
    lastName: "เจริญสุข",
    classRoom: "ม.4/1",
    number: "1",
    preMidterm: 28,  // Full 30
    midterm: 18,     // Full 20
    postMidterm: 19, // Full 20
    final: 26        // Full 30 (Total 91 -> Grade 4.0)
  },
  {
    id: "66002",
    prefix: "นางสาว",
    firstName: "ชลธิชา",
    lastName: "อนันตชัย",
    classRoom: "ม.4/1",
    number: "2",
    preMidterm: 26,
    midterm: 17,
    postMidterm: 18,
    final: 24        // Total 85 -> Grade 4.0
  },
  {
    id: "66003",
    prefix: "นาย",
    firstName: "ณัฐพงษ์",
    lastName: "วงศ์สว่าง",
    classRoom: "ม.4/1",
    number: "3",
    preMidterm: 24,
    midterm: 15,
    postMidterm: 16,
    final: 22        // Total 77 -> Grade 3.5
  },
  {
    id: "66004",
    prefix: "นางสาว",
    firstName: "ธนพร",
    lastName: "ศรีสุข",
    classRoom: "ม.4/1",
    number: "4",
    preMidterm: 22,
    midterm: 14,
    postMidterm: 15,
    final: 21        // Total 72 -> Grade 3.0
  },
  {
    id: "66005",
    prefix: "นาย",
    firstName: "ปกรณ",
    lastName: "มีมงคล",
    classRoom: "ม.4/1",
    number: "5",
    preMidterm: 20,
    midterm: 13,
    postMidterm: 14,
    final: 20        // Total 67 -> Grade 2.5
  },
  {
    id: "66006",
    prefix: "นางสาว",
    firstName: "ปิยะดา",
    lastName: "บุญครอง",
    classRoom: "ม.4/1",
    number: "6",
    preMidterm: 18,
    midterm: 12,
    postMidterm: 13,
    final: 19        // Total 62 -> Grade 2.0
  },
  {
    id: "66007",
    prefix: "นาย",
    firstName: "ภานุพงศ์",
    lastName: "เลิศปัญญา",
    classRoom: "ม.4/1",
    number: "7",
    preMidterm: 17,
    midterm: 11,
    postMidterm: 12,
    final: 17        // Total 57 -> Grade 1.5
  },
  {
    id: "66008",
    prefix: "นางสาว",
    firstName: "วรันธร",
    lastName: "รัตนเพชร",
    classRoom: "ม.4/1",
    number: "8",
    preMidterm: 16,
    midterm: 10,
    postMidterm: 11,
    final: 15        // Total 52 -> Grade 1.0
  },
  {
    id: "66009",
    prefix: "นาย",
    firstName: "ศุภกิตติ์",
    lastName: "สุขเกษม",
    classRoom: "ม.4/1",
    number: "9",
    preMidterm: 13,
    midterm: 8,
    postMidterm: 10,
    final: 12        // Total 43 -> Grade 0
  },
  {
    id: "66010",
    prefix: "นางสาว",
    firstName: "อารียา",
    lastName: "อินทร์แก้ว",
    classRoom: "ม.4/1",
    number: "10",
    preMidterm: 29,
    midterm: 19,
    postMidterm: 20,
    final: 27        // Total 95 -> Grade 4.0
  },

  // ห้อง ม.4/2
  {
    id: "66011",
    prefix: "นาย",
    firstName: "กฤษดา",
    lastName: "พัฒนกุล",
    classRoom: "ม.4/2",
    number: "1",
    preMidterm: 27,
    midterm: 18,
    postMidterm: 18,
    final: 25        // Total 88 -> Grade 4.0
  },
  {
    id: "66012",
    prefix: "นางสาว",
    firstName: "จิราพร",
    lastName: "แก้วมณี",
    classRoom: "ม.4/2",
    number: "2",
    preMidterm: 25,
    midterm: 16,
    postMidterm: 17,
    final: 23        // Total 81 -> Grade 4.0
  },
  {
    id: "66013",
    prefix: "นาย",
    firstName: "ชยพล",
    lastName: "ธรรมคุณ",
    classRoom: "ม.4/2",
    number: "3",
    preMidterm: 23,
    midterm: 15,
    postMidterm: 16,
    final: 22        // Total 76 -> Grade 3.5
  },
  {
    id: "66014",
    prefix: "นางสาว",
    firstName: "ณิชารีย์",
    lastName: "พิพัฒน์",
    classRoom: "ม.4/2",
    number: "4",
    preMidterm: 21,
    midterm: 14,
    postMidterm: 15,
    final: 20        // Total 70 -> Grade 3.0
  },
  {
    id: "66015",
    prefix: "นาย",
    firstName: "ทศพล",
    lastName: "เรืองเดช",
    classRoom: "ม.4/2",
    number: "5",
    preMidterm: 19,
    midterm: 13,
    postMidterm: 14,
    final: 19        // Total 65 -> Grade 2.5
  },
  {
    id: "66016",
    prefix: "นางสาว",
    firstName: "นภัสสร",
    lastName: "จินดาพงษ์",
    classRoom: "ม.4/2",
    number: "6",
    preMidterm: 18,
    midterm: 12,
    postMidterm: 12,
    final: 18        // Total 60 -> Grade 2.0
  },
  {
    id: "66017",
    prefix: "นาย",
    firstName: "ปรเมศวร์",
    lastName: "โชคดี",
    classRoom: "ม.4/2",
    number: "7",
    preMidterm: 16,
    midterm: 11,
    postMidterm: 11,
    final: 17        // Total 55 -> Grade 1.5
  },
  {
    id: "66018",
    prefix: "นางสาว",
    firstName: "ปัณฑิตา",
    lastName: "ทองแท้",
    classRoom: "ม.4/2",
    number: "8",
    preMidterm: 15,
    midterm: 10,
    postMidterm: 10,
    final: 15        // Total 50 -> Grade 1.0
  },
  {
    id: "66019",
    prefix: "นาย",
    firstName: "พงศกร",
    lastName: "มั่นคง",
    classRoom: "ม.4/2",
    number: "9",
    preMidterm: 14,
    midterm: 9,
    postMidterm: 10,
    final: 14        // Total 47 -> Grade 0
  },
  {
    id: "66020",
    prefix: "นางสาว",
    firstName: "ภัทรวดี",
    lastName: "วิเศษสมิต",
    classRoom: "ม.4/2",
    number: "10",
    preMidterm: 28,
    midterm: 19,
    postMidterm: 19,
    final: 26        // Total 92 -> Grade 4.0
  }
];

// Grade Calculator based on total score and custom scale
export function calculateGrade(totalScore, scale = DEFAULT_SETTINGS.gradeScale) {
  const score = Math.round(Number(totalScore) || 0);
  const sortedScale = [...scale].sort((a, b) => b.min - a.min);
  for (const tier of sortedScale) {
    if (score >= tier.min) {
      return tier;
    }
  }
  return sortedScale[sortedScale.length - 1] || { grade: "0", label: "ไม่ผ่าน", color: "#ef4444" };
}

// Calculate total score of a student
export function calculateTotalScore(student) {
  const pre = Number(student.preMidterm) || 0;
  const mid = Number(student.midterm) || 0;
  const post = Number(student.postMidterm) || 0;
  const fin = Number(student.final) || 0;
  return pre + mid + post + fin;
}

// Target Score Advisor: Calculate final score needed to unlock target grade
export function calculateTargetScoreNeeded(student, targetGradeValue, settings = DEFAULT_SETTINGS) {
  const currentAccumulated = (Number(student.preMidterm) || 0) + 
                            (Number(student.midterm) || 0) + 
                            (Number(student.postMidterm) || 0);
  
  const finalMax = Number(settings.weights.final) || 30;
  const targetTier = settings.gradeScale.find(t => t.grade === targetGradeValue);
  if (!targetTier) return null;

  const scoreNeeded = targetTier.min - currentAccumulated;
  
  if (scoreNeeded <= 0) {
    return { status: "achieved", needed: 0, text: "คะแนนสะสมของคุณผ่านเกณฑ์เกรดนี้แล้ว!" };
  } else if (scoreNeeded <= finalMax) {
    return { status: "possible", needed: scoreNeeded, finalMax, text: `ต้องทำคะแนนสอบปลายภาคอย่างน้อย ${scoreNeeded} จาก ${finalMax} คะแนน` };
  } else {
    return { status: "impossible", needed: scoreNeeded, finalMax, text: `คะแนนสะสมก่อนปลายภาคไม่เพียงพอต่อเกรดนี้ (ขาด ${scoreNeeded} คะแนน)` };
  }
}

// Local Storage Helper
const STORAGE_KEY_STUDENTS = "tb_grade_system_students";
const STORAGE_KEY_SETTINGS = "tb_grade_system_settings";

export function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Failed to load settings from LocalStorage", e);
  }
  return DEFAULT_SETTINGS;
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error("Failed to save settings to LocalStorage", e);
  }
}

export function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_STUDENTS);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Failed to load students from LocalStorage", e);
  }
  return INITIAL_STUDENTS;
}

export function saveStudents(students) {
  try {
    localStorage.setItem(STORAGE_KEY_STUDENTS, JSON.stringify(students));
  } catch (e) {
    console.error("Failed to save students to LocalStorage", e);
  }
}

// Fetch from Google Apps Script Web App API if scriptUrl is configured
export async function syncWithAppsScript(scriptUrl) {
  if (!scriptUrl) return null;
  try {
    const res = await fetch(`${scriptUrl}?action=getStudents`);
    if (!res.ok) throw new Error("HTTP error " + res.status);
    const json = await res.json();
    if (json.status === "success" && Array.isArray(json.data)) {
      saveStudents(json.data);
      return json.data;
    }
  } catch (err) {
    console.warn("Apps Script sync fallback to local storage", err);
  }
  return null;
}
