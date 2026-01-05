import ExcelJS from 'exceljs';
import puppeteer from 'puppeteer';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function generateReportCardPDF(studentId, semester) {
  const student = await prisma.studentProfile.findUnique({ where: { id: studentId }});
  const result = await prisma.result.findUnique({ where: { studentId_semester: { studentId, semester } }});
  const enrollments = await prisma.enrollment.findMany({ where: { studentId, semester }, include: { course: true, marks: true } });

  const rowsHtml = enrollments.map(e=>`
    <tr>
      <td>${e.course.code}</td><td>${e.course.name}</td><td>${e.course.credits}</td>
      <td>${e.marks.reduce((s,m)=> s + m.obtained, 0)}</td>
    </tr>`).join('');

  const html = `
  <html>
  <head>
  <style>
  body { font-family: Arial, sans-serif; padding: 24px; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #ddd; padding: 8px; }
  h1 { font-size: 20px; }
  </style>
  </head>
  <body>
    <h1>Report Card - Semester ${semester}</h1>
    <p><strong>Roll No:</strong> ${student?.rollNo} &nbsp; <strong>Program:</strong> ${student?.program}</p>
    <p><strong>SGPA:</strong> ${result?.sgpa} &nbsp; <strong>CGPA:</strong> ${result?.cgpa} &nbsp; <strong>Percentage:</strong> ${result?.percentage}%</p>
    <table>
      <thead><tr><th>Code</th><th>Course</th><th>Credits</th><th>Marks</th></tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  </body>
  </html>`;

  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(html);
  const pdf = await page.pdf({ format: 'A4', printBackground: true });
  await browser.close();
  return pdf;
}

export async function generateMeritListExcel(semester) {
  const results = await prisma.result.findMany({ where: { semester }, include: { student: true } });
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet(`Merit Sem ${semester}`);
  ws.columns = [
    { header: 'Roll No', key: 'rollNo', width: 15 },
    { header: 'Program', key: 'program', width: 20 },
    { header: 'SGPA', key: 'sgpa', width: 10 },
    { header: 'CGPA', key: 'cgpa', width: 10 },
    { header: 'Percentage', key: 'percentage', width: 12 }
  ];
  results.sort((a,b)=> b.sgpa - a.sgpa).forEach(r=>{
    ws.addRow({ rollNo: r.student.rollNo, program: r.student.program, sgpa: r.sgpa, cgpa: r.cgpa, percentage: r.percentage });
  });
  const buf = await wb.xlsx.writeBuffer();
  return buf;
}
