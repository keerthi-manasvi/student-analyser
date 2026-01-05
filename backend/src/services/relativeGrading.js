export function relativeGradePoint(mark, classMarks, thresholds) {
  const mean = classMarks.reduce((a,b)=>a+b,0)/classMarks.length;
  const sd = Math.sqrt(classMarks.reduce((s,m)=> s + Math.pow(m-mean,2),0)/classMarks.length) || 1;
  const z = (mark - mean) / sd;
  const t = thresholds.sort((a,b)=> b.z - a.z).find(th => z >= th.z);
  return t ? t.gp : 0;
}
