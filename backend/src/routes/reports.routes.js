import { Router } from 'express';
import { requireAuth, requireRole } from '../auth/middleware.js';
import { generateReportCardPDF, generateMeritListExcel } from '../services/reports.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const r = Router();

r.get('/pdf', requireAuth, requireRole(['ADMIN','FACULTY']), async (req, res) => {
  const semester = Number(req.query.semester || 1);
  const student = await prisma.studentProfile.findFirst();
  if (!student) return res.status(404).json({ error: 'No student found' });
  const pdf = await generateReportCardPDF(student.id, semester);
  res.setHeader('Content-Type', 'application/pdf');
  res.send(pdf);
});

r.get('/excel', requireAuth, requireRole(['ADMIN','FACULTY']), async (req, res) => {
  const semester = Number(req.query.semester || 1);
  const buf = await generateMeritListExcel(semester);
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.send(buf);
});

export default r;
