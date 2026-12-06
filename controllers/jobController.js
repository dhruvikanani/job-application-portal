const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc Get all jobs (Auto-seeds sample jobs if DB is empty)
exports.getJobs = async (req, res) => {
  try {
    let jobs = await Job.find();
    if (jobs.length === 0) {
      jobs = await Job.insertMany([
        {
          title: 'Node.js Backend Developer',
          company: 'Potenz Technology',
          location: 'Remote / Hybrid',
          salary: '6 - 10 LPA',
          description: 'Build scalable RESTful APIs using Node.js, Express, and MongoDB.'
        },
        {
          title: 'Full Stack MERN Developer',
          company: 'TechNova Solutions',
          location: 'Bangalore',
          salary: '8 - 12 LPA',
          description: 'Develop modern web applications with React and Node.js.'
        },
        {
          title: 'Junior API Engineer',
          company: 'CloudScale Systems',
          location: 'Ahmedabad',
          salary: '4 - 6 LPA',
          description: 'Design, test, and document backend microservices.'
        }
      ]);
    }
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Apply for a job
exports.applyForJob = async (req, res) => {
  try {
    const jobId = req.params.jobId;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const resumeToUse = req.file ? req.file.path.replace(/\\/g, '/') : req.user.resumePath;
    if (!resumeToUse) {
      return res.status(400).json({ message: 'Please upload a resume first or attach one while applying' });
    }

    const alreadyApplied = await Application.findOne({ user: req.user._id, job: jobId });
    if (alreadyApplied) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    const application = await Application.create({
      user: req.user._id,
      job: jobId,
      resume: resumeToUse
    });

    res.status(201).json({ message: 'Application submitted successfully', application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get logged-in candidate's submitted applications
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user._id })
      .populate('job', 'title company location salary')
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};