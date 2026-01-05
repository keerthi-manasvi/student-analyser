import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { config } from './config.js';
import authRoutes from './routes/auth.routes.js';
import coursesRoutes from './routes/courses.routes.js';
import studentsRoutes from './routes/students.routes.js';
import marksRoutes from './routes/marks.routes.js';
import resultsRoutes from './routes/results.routes.js';
import gradePolicyRoutes from './routes/gradePolicy.routes.js';
import reportsRoutes from './routes/reports.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';

const app = express();
app.use(cors({ origin: config.frontendUrl, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/students', studentsRoutes);
app.use('/api/marks', marksRoutes);
app.use('/api/results', resultsRoutes);
app.use('/api/grade-policy', gradePolicyRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/analytics', analyticsRoutes);

app.listen(config.port, () => {
  console.log(`Backend running on :${config.port}`);
});
