import nodemailer from 'nodemailer';
import { config } from '../config.js';

const transporter = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  secure: false,
  auth: { user: config.smtp.user, pass: config.smtp.pass }
});

export async function sendEmail(to, subject, html) {
  await transporter.sendMail({ from: config.smtp.user, to, subject, html });
}
