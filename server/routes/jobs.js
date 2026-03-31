const router = require('express').Router();
const { getJobs, getJobById, createJob, updateJob, deleteJob } = require('../controllers/jobController');
const { protect, role } = require('../middleware/authMiddleware');
router.get('/', getJobs);
router.get('/:id', getJobById);
router.post('/', protect, role('employer'), createJob);
router.put('/:id', protect, role('employer'), updateJob);
router.delete('/:id', protect, role('employer'), deleteJob);
module.exports = router;