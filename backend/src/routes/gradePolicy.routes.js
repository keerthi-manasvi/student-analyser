import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth, requireRole } from '../auth/middleware.js';

const prisma = new PrismaClient();
const r = Router();

r.post('/', requireAuth, requireRole(['ADMIN']), async (req, res) => {
  const { scheme, config } = req.body;
  const gp = await prisma.gradePolicy.create({ data: { scheme, config } });
  res.json(gp);
});

r.get('/', requireAuth, async (_req, res) => {
  const gp = await prisma.gradePolicy.findFirst({ orderBy: { createdAt: 'desc' } });
  res.json(gp || null);
});

export default r;
