import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth } from '../auth/middleware.js';

const prisma = new PrismaClient();
const r = Router();

r.get('/', requireAuth, async (req, res) => {
  const user = req.user;
  if (user.role === 'STUDENT') {
    const student = await prisma.studentProfile.findFirst({ where: { userId: user.sub } });
    const results = student ? await prisma.result.findMany({ where: { studentId: student.id }}) : [];
    return res.json(results);
  } else {
    const results = await prisma.result.findMany({ include: { student: true } });
    res.json(results);
  }
});

export default r;
