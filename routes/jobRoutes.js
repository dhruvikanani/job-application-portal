const express = require('express');
const router = express.Router();
const { getJobs, applyForJob, getMyApplications } = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getJobs);
router.post('/:jobId/apply', protect, upload.single('resume'), applyForJob);
router.get('/my-applications', protect, getMyApplications);

module.exports = router;