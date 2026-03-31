const db = require('../config/db');

exports.getJobs = async (req, res) => {
  const { keyword, location, job_type } = req.query;
  let query = `SELECT j.*, u.name as employer_name, ep.company_name
               FROM jobs j
               JOIN users u ON j.employer_id = u.id
               LEFT JOIN employer_profiles ep ON u.id = ep.user_id
               WHERE j.status = 'active'`;
  const params = [];

  if (keyword && keyword.trim() !== '') {
    query += ' AND (j.title LIKE ? OR j.skills_required LIKE ?)';
    params.push(`%${keyword}%`, `%${keyword}%`);
  }
  if (location && location.trim() !== '') {
    query += ' AND j.location LIKE ?';
    params.push(`%${location}%`);
  }
  if (job_type && job_type.trim() !== '') {
    query += ' AND j.job_type = ?';
    params.push(job_type);
  }

  query += ' ORDER BY j.created_at DESC';

  try {
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getJobById = async (req, res) => {
  const [rows] = await db.query(
    `SELECT j.*, u.name as employer_name, ep.company_name, ep.company_logo, ep.description as company_desc
     FROM jobs j JOIN users u ON j.employer_id = u.id
     LEFT JOIN employer_profiles ep ON u.id = ep.user_id
     WHERE j.id = ?`, [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ message: 'Job not found' });
  res.json(rows[0]);
};

exports.createJob = async (req, res) => {
  const { title, description, location, salary_min, salary_max, job_type, skills_required } = req.body;
  await db.query(
    'INSERT INTO jobs (employer_id, title, description, location, salary_min, salary_max, job_type, skills_required) VALUES (?,?,?,?,?,?,?,?)',
    [req.user.id, title, description, location, salary_min, salary_max, job_type, skills_required]
  );
  res.status(201).json({ message: 'Job created' });
};

exports.updateJob = async (req, res) => {
  const { title, description, location, salary_min, salary_max, job_type, skills_required, status } = req.body;
  await db.query(
    'UPDATE jobs SET title=?, description=?, location=?, salary_min=?, salary_max=?, job_type=?, skills_required=?, status=? WHERE id=? AND employer_id=?',
    [title, description, location, salary_min, salary_max, job_type, skills_required, status, req.params.id, req.user.id]
  );
  res.json({ message: 'Job updated' });
};

exports.deleteJob = async (req, res) => {
  await db.query('DELETE FROM jobs WHERE id=? AND employer_id=?', [req.params.id, req.user.id]);
  res.json({ message: 'Job deleted' });
};