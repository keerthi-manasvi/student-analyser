import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function classAnalytics() {
  const courses = await prisma.course.findMany();
  const averages = await Promise.all(courses.map(async (c) => {
    const marks = await prisma.marks.findMany({ where: { enrollment: { courseId: c.id } } });
    const avg = marks.length ? marks.reduce((s,m)=> s + m.obtained, 0) / marks.length : 0;
    return { courseCode: c.code, average: +avg.toFixed(2) };
  }));
  const passFail = [
    { label: 'Pass', value: averages.filter(a => a.average >= 40).length },
    { label: 'Fail', value: averages.filter(a => a.average < 40).length }
  ];
  return { courses: averages, passFail };
}

export async function studentTrend(studentId) {
  const results = await prisma.result.findMany({ where: { studentId }, orderBy: { semester: 'asc' } });
  return { semesters: results.map(r => ({ semester: r.semester, sgpa: r.sgpa, cgpa: r.cgpa })) };
}
