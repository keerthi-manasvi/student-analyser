import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth, requireRole } from '../auth/middleware.js';

const prisma = new PrismaClient();
const r = Router();

r.get('/', requireAuth, requireRole(['ADMIN','FACULTY']), async (_req, res) => {
  const students = await prisma.studentProfile.findMany();
  res.json(students);
});

export default r;
