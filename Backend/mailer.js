import nodemailer from 'nodemailer';
import { Student } from './models/Student.js';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT || 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    console.warn('SMTP not configured (SMTP_HOST, SMTP_USER, SMTP_PASS). Emails will be logged only.');
    return null;
  }
  transporter = nodemailer.createTransport({
    host,
    port: Number(port),
    secure: port === '465',
    auth: { user, pass },
  });
  return transporter;
}

export async function sendProductReleaseNotification(product, toEmail, toName = '') {
  const subject = `New product: ${product.name} – Campus Threads Co.`;
  const html = `
    <h2>New product just dropped</h2>
    <p>Hi${toName ? ` ${toName}` : ''},</p>
    <p><strong>${product.name}</strong> is now available on Campus Threads Co.</p>
    <p>Price: ₹${product.price}</p>
    <p>Category: ${product.category} – ${product.subcategory}</p>
    ${product.description ? `<p>${product.description}</p>` : ''}
    <p><a href="${process.env.APP_URL || 'http://localhost:8080'}">Shop now</a></p>
    <p>– Campus Threads Co.</p>
  `;
  const from = process.env.FROM_EMAIL || process.env.SMTP_USER || 'noreply@campusthreads.com';

  const transport = getTransporter();
  if (transport) {
    await transport.sendMail({
      from,
      to: toEmail,
      subject,
      html,
    });
    return { sent: true };
  }
  console.log('[Mail not configured] Would send to', toEmail, ':', subject);
  return { sent: false, simulated: true };
}

export async function notifyStudentsOfNewProduct(product) {
  const students = await Student.find({}).lean();
  const results = { sent: 0, failed: 0 };
  for (const s of students) {
    try {
      const r = await sendProductReleaseNotification(product, s.email, s.name);
      if (r.sent) results.sent++;
      else if (r.simulated) results.sent++;
    } catch (err) {
      console.error('Email failed for', s.email, err.message);
      results.failed++;
    }
  }
  return results;
}
