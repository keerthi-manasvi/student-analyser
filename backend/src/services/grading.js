export function absoluteGradePoint(mark, bands) {
  const band = bands.find(b => mark >= b.min && mark <= b.max);
  return band ? band.gp : 0;
}

export function computeSGPA(courses, bands) {
  const totalCredits = courses.reduce((s,c)=> s + c.credits, 0);
  const totalPoints = courses.reduce((s,c)=> s + absoluteGradePoint(c.mark, bands) * c.credits, 0);
  return totalCredits ? +(totalPoints / totalCredits).toFixed(2) : 0;
}

export function computeCGPA(semesters) {
  const totalCredits = semesters.reduce((s,c)=> s + c.credits, 0);
  const totalPoints = semesters.reduce((s,c)=> s + c.gp * c.credits, 0);
  return totalCredits ? +(totalPoints / totalCredits).toFixed(2) : 0;
}

export function percentageFromMarks(marks, maxMarks) {
  const total = marks.reduce((s,m)=> s+m, 0);
  const max = maxMarks.reduce((s,m)=> s+m, 0);
  return max ? +((total / max) * 100).toFixed(2) : 0;
}
