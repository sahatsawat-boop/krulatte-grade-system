/**
 * ============================================================================
 * ระบบซิงค์คะแนน Google Classroom & Google Sheets สู่ Web App ตัดเกรดโรงเรียนธัญบุรี
 * ============================================================================
 * วิธีใช้งาน:
 * 1. เปิด Google Sheets (ไฟล์ "เก็บคะแนน.gsheet")
 * 2. ไปที่เมนู "ส่วนขยาย" (Extensions) > "Apps Script"
 * 3. วางโค้ดนี้ทั้งหมดลงในไฟล์ Code.gs
 * 4. กดปุ่ม "การทำให้ใช้งานได้" (Deploy) > "การทำให้ใช้งานได้รายการใหม่" (New deployment)
 * 5. เลือกประเภท: "เว็บแอป" (Web app)
 * 6. ตั้งค่าผู้มีสิทธิ์เข้าถึง: "ทุกคน" (Anyone)
 * 7. คัดลอก URL Web App มาใส่ในหน้าตั้งค่าของระบบบนเว็บ
 */

// ฟังก์ชันสำหรับตอบรับ HTTP GET Request จากเว็บ
function doGet(e) {
  var action = e ? e.parameter.action : 'getStudents';
  
  if (action === 'getStudents') {
    var data = getStudentsFromSheet();
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      data: data
    })).setMimeType(ContentService.MimeType.JSON);
  }
  
  return ContentService.createTextOutput(JSON.stringify({
    status: 'error',
    message: 'Invalid Action Parameter'
  })).setMimeType(ContentService.MimeType.JSON);
}

// อ่านข้อมูลนักเรียนจาก Google Sheet
function getStudentsFromSheet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var range = sheet.getDataRange();
  var values = range.getValues();
  
  var students = [];
  
  // ข้าม Header Line Row 0
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    if (!row[0]) continue; // ข้ามบรรทัดว่าง
    
    students.push({
      id: String(row[0]),
      prefix: String(row[1] || ''),
      firstName: String(row[2] || ''),
      lastName: String(row[3] || ''),
      classRoom: String(row[4] || ''),
      number: String(row[5] || ''),
      preMidterm: Number(row[6]) || 0,
      midterm: Number(row[7]) || 0,
      postMidterm: Number(row[8]) || 0,
      final: Number(row[9]) || 0
    });
  }
  
  return students;
}

/**
 * [ออปชันเสริม] ดึงข้อมูลจาก Google Classroom โดยตรง
 * ต้องเปิดใช้งาน Google Classroom API ใน Apps Script Services ก่อน
 */
function syncClassroomScoresToSheet(courseId) {
  if (!Classroom) {
    Logger.log("กรุณาเปิดบริการ Classroom API ในเมนู Services ก่อนใช้งาน");
    return;
  }
  
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var coursework = Classroom.Courses.CourseWork.list(courseId).courseWork;
  var students = Classroom.Courses.Students.list(courseId).students;
  
  Logger.log("ดึงข้อมูลนักเรียนสำเร็จ " + (students ? students.length : 0) + " คน");
}
