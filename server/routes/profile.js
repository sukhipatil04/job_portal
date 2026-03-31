const router = require('express').Router();
const multer = require('multer');
const db = require('../config/db');
const { protect } = require('../middleware/authMiddleware');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.get('/', protect, async (req, res) => {
  try {
    const table = req.user.role === 'seeker' ? 'seeker_profiles' : 'employer_profiles';
    const [rows] = await db.query(`SELECT * FROM ${table} WHERE user_id=?`, [req.user.id]);
    res.json(rows[0] || {});
  } catch (err) {
    res.json({});
  }
});

router.put('/', protect, async (req, res) => {
  try {
    const { bio, skills, location, company_name, website, description } = req.body;
    if (req.user.role === 'seeker') {
      const [existing] = await db.query('SELECT id FROM seeker_profiles WHERE user_id=?', [req.user.id]);
      if (existing.length) {
        await db.query('UPDATE seeker_profiles SET bio=?, skills=?, location=? WHERE user_id=?', [bio, skills, location, req.user.id]);
      } else {
        await db.query('INSERT INTO seeker_profiles (user_id, bio, skills, location) VALUES (?,?,?,?)', [req.user.id, bio, skills, location]);
      }
    } else {
      const [existing] = await db.query('SELECT id FROM employer_profiles WHERE user_id=?', [req.user.id]);
      if (existing.length) {
        await db.query('UPDATE employer_profiles SET company_name=?, website=?, description=? WHERE user_id=?', [company_name, website, description, req.user.id]);
      } else {
        await db.query('INSERT INTO employer_profiles (user_id, company_name, website, description) VALUES (?,?,?,?)', [req.user.id, company_name, website, description]);
      }
    }
    res.json({ message: 'Profile saved' });
  } catch (err) {
    console.error('Profile error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});
router.post('/resume', protect, upload.single('resume'), async (req, res) => {
  try {
    const url = `/uploads/${req.file.filename}`;
    const [existing] = await db.query('SELECT id FROM seeker_profiles WHERE user_id=?', [req.user.id]);
    if (existing.length) {
      await db.query('UPDATE seeker_profiles SET resume_url=? WHERE user_id=?', [url, req.user.id]);
    } else {
      await db.query('INSERT INTO seeker_profiles (user_id, resume_url) VALUES (?,?)', [req.user.id, url]);
    }
    res.json({ url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Upload failed' });
  }
});

module.exports = router;