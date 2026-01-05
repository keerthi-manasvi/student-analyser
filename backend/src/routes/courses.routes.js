import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth, requireRole } from '../auth/middleware.js';

const prisma = new PrismaClient();
const r = Router();

r.get('/', requireAuth, async (_req, res) => {
  const courses = await prisma.course.findMany();
  res.json(courses);
});

r.post('/', requireAuth, requireRole(['ADMIN']), async (req, res) => {
  const { code, name, credits, maxMarks } = req.body;
  const course = await prisma.course.create({ data: { code, name, credits, maxMarks } });
  res.json(course);
});

export default r;
