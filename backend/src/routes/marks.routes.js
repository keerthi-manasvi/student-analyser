import { Router } from 'express';
import multer from 'multer';
import { PrismaClient } from '@prisma/client';
import { requireAuth, requireRole } from '../auth/middleware.js';
import { uploadSchema } from '../utils/validation.js';
import { parsePdf } from '../services/pdfProxy.js';
import { computeSGPA, computeCGPA, percentageFromMarks } from '../services/grading.js';

const prisma = new PrismaClient();
const r = Router();
const upload = multer();

r.post('/parse-pdf', requireAuth, requireRole(['ADMIN','FACULTY']), upload.single('file'), async (req, res) => {
  const data = await parsePdf(req.file);
  res.json(data);
});

r.post('/upload', requireAuth, requireRole(['ADMIN','FACULTY']), async (req, res) => {
  const { error, value } = uploadSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const { semester, courseCode, rows } = value;

  const course = await prisma.course.findUnique({ where: { code: courseCode } });
  if (!course) return res.status(400).json({ error: 'Course not found' });

  for (const row of rows) {
    let student = await prisma.studentProfile.findUnique({ where: { rollNo: row.rollNo } });
    if (!student) {
      student = await prisma.studentProfile.create({ data: { rollNo: row.rollNo, program: 'B.Tech', batch: 2025, currentSem: semester } });
    }
    let enrollment = await prisma.enrollment.findFirst({ where: { studentId: student.id, courseId: course.id, semester } });
    if (!enrollment) {
      enrollment = await prisma.enrollment.create({ data: { studentId: student.id, courseId: course.id, semester, academicYear: '2025-26' } });
    }
    await prisma.marks.upsert({
      where: { enrollmentId_component: { enrollmentId: enrollment.id, component: row.component || 'TOTAL' } },
      update: { obtained: row.obtainedMarks },
      create: { enrollmentId: enrollment.id, component: row.component || 'TOTAL', obtained: row.obtainedMarks }
    });
  }

  const students = await prisma.studentProfile.findMany();
  const gp = await prisma.gradePolicy.findFirst({ orderBy: { createdAt: 'desc' } });
  const bands = (gp?.config)?.bands ?? [
    { grade: 'O', min: 90, max: 100, gp: 10 },
    { grade: 'A+', min: 80, max: 89, gp: 9 },
    { grade: 'A', min: 70, max: 79, gp: 8 },
    { grade: 'B', min: 60, max: 69, gp: 7 },
    { grade: 'C', min: 50, max: 59, gp: 6 },
    { grade: 'D', min: 40, max: 49, gp: 5 },
    { grade: 'F', min: 0, max: 39, gp: 0 }
  ];

  for (const s of students) {
    const enrollments = await prisma.enrollment.findMany({ where: { studentId: s.id, semester }, include: { course: true, marks: true } });
    const coursesForSGPA = enrollments.map(e => ({
      credits: e.course.credits,
      mark: e.marks.reduce((sum,m)=> sum + m.obtained, 0)
    }));
    const sgpa = computeSGPA(coursesForSGPA, bands);
    const previous = await prisma.result.findMany({ where: { studentId: s.id } });
    const cgpa = computeCGPA([...previous.map(r => ({ credits: 20, gp: r.sgpa })), { credits: coursesForSGPA.reduce((s,c)=> s + c.credits,0), gp: sgpa }]);
    const percentage = percentageFromMarks(coursesForSGPA.map(c=>c.mark), enrollments.map(e=>e.course.maxMarks));
    const status = coursesForSGPA.every(c=> c.mark >= 40) ? 'PASS' : 'FAIL';

    await prisma.result.upsert({
      where: { studentId_semester: { studentId: s.id, semester } },
      update: { sgpa, cgpa, percentage, status },
      create: { studentId: s.id, semester, sgpa, cgpa, percentage, status }
    });
  }

  res.json({ ok: true });
});

export default r;
