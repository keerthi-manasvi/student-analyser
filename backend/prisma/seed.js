import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminPass = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { email: 'admin@example.com', name: 'Admin', role: 'ADMIN', passwordHash: adminPass }
  });

  await prisma.course.createMany({
    data: [
      { code: 'CS101', name: 'Programming', credits: 4, maxMarks: 100 },
      { code: 'CS102', name: 'Data Structures', credits: 3, maxMarks: 100 }
    ],
    skipDuplicates: true
  });
}

main().finally(() => prisma.$disconnect());
