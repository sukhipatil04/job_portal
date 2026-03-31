const db = require('../config/db');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

exports.applyToJob = async (req, res) => {
  const { cover_letter } = req.body;
  const { jobId } = req.params;
  // Check already applied
  const [existing] = await db.query(
    'SELECT id FROM applications WHERE job_id=? AND seeker_id=?', [jobId, req.user.id]
  );
  if (existing.length) return res.status(400).json({ message: 'Already applied' });
  await db.query(
    'INSERT INTO applications (job_id, seeker_id, cover_letter) VALUES (?,?,?)',
    [jobId, req.user.id, cover_letter]
  );
  res.status(201).json({ message: 'Applied successfully' });
};

exports.getMyApplications = async (req, res) => {
  const [rows] = await db.query(
    `SELECT a.*, j.title as job_title, j.location, ep.company_name
     FROM applications a JOIN jobs j ON a.job_id = j.id
     LEFT JOIN employer_profiles ep ON j.employer_id = ep.user_id
     WHERE a.seeker_id = ? ORDER BY a.applied_at DESC`, [req.user.id]
  );
  res.json(rows);
};

exports.getJobApplicants = async (req, res) => {
  const [rows] = await db.query(
    `SELECT a.*, u.name as seeker_name, u.email, sp.skills, sp.resume_url
     FROM applications a JOIN users u ON a.seeker_id = u.id
     LEFT JOIN seeker_profiles sp ON u.id = sp.user_id
     WHERE a.job_id = ?`, [req.params.jobId]
  );
  res.json(rows);
};

exports.updateApplicationStatus = async (req, res) => {
  const { status } = req.body;
  const [app] = await db.query(
    'SELECT a.*, u.email, u.name FROM applications a JOIN users u ON a.seeker_id = u.id WHERE a.id=?',
    [req.params.id]
  );
  await db.query('UPDATE applications SET status=? WHERE id=?', [status, req.params.id]);
  // Send email notification
  if (app.length) {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: app[0].email,
      subject: 'Application Update — ${status}',
      text:'Hi ${app[0].name}, your application status has been updated to: ${status}.'
    });
  }
  res.json({ message: 'Status updated' });
};