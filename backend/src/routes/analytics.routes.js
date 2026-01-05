import { Router } from 'express';
import { requireAuth } from '../auth/middleware.js';
import { classAnalytics, studentTrend } from '../services/analytics.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const r = Router();

r.get('/class', requireAuth, async (_req, res) => {
  res.json(await classAnalytics());
});

r.get('/student-trend', requireAuth, async (req, res) => {
  const student = await prisma.studentProfile.findFirst();
  const id = student?.id || '';
  res.json(await studentTrend(id));
});

export default r;
