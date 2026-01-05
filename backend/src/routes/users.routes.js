import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth, requireRole } from '../auth/middleware.js';

const prisma = new PrismaClient();
const r = Router();

r.get('/', requireAuth, requireRole(['ADMIN']), async (_req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

export default r;
