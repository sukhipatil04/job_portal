const router = require('express').Router();
const db = require('../config/db');
const { protect, role } = require('../middleware/authMiddleware');

router.get('/employers', protect, role('admin'), async (req, res) => {
  const [rows] = await db.query(
    `SELECT u.id, u.name, u.email, ep.company_name, ep.is_approved
     FROM users u JOIN employer_profiles ep ON u.id = ep.user_id WHERE u.role='employer'`
  );
  res.json(rows);
});

router.put('/employers/:id/approve', protect, role('admin'), async (req, res) => {
  await db.query('UPDATE employer_profiles SET is_approved=TRUE WHERE user_id=?', [req.params.id]);
  res.json({ message: 'Employer approved' });
});

router.get('/stats', protect, role('admin'), async (req, res) => {
  const [[users]] = await db.query('SELECT COUNT(*) as count FROM users');
  const [[jobs]] = await db.query('SELECT COUNT(*) as count FROM jobs');
  const [[apps]] = await db.query('SELECT COUNT(*) as count FROM applications');
  res.json({ users: users.count, jobs: jobs.count, applications: apps.count });
});

module.exports = router;