const router = require('express').Router();
const ctrl = require('../controllers/applicationController');
const { protect, role } = require('../middleware/authMiddleware');
router.post('/:jobId', protect, role('seeker'), ctrl.applyToJob);
router.get('/my', protect, role('seeker'), ctrl.getMyApplications);
router.get('/job/:jobId', protect, role('employer'), ctrl.getJobApplicants);
router.put('/:id/status', protect, role('employer'), ctrl.updateApplicationStatus);
module.exports = router;