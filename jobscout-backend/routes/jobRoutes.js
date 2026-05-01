const express = require('express');
const axios = require('axios');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/search', async (req, res, next) => {
  try {
    const { role, location } = req.query;

    if (!role || !location) {
      return res.status(400).json({ error: 'Role and location are required' });
    }

    const query = `${role} in ${location}`;

    const options = {
      method: 'GET',
      url: 'https://jsearch.p.rapidapi.com/search',
      params: { query, page: '1', num_pages: '1' },
      headers: {
        'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
      }
    };

    const response = await axios.request(options);
    const rawJobs = response.data.data || [];

    const jobs = rawJobs.map(job => ({
      jobId: job.job_id,
      title: job.job_title,
      company: job.employer_name,
      location: `${job.job_city || ''}, ${job.job_country || ''}`.trim(),
      salary: job.job_min_salary
        ? `$${job.job_min_salary} - $${job.job_max_salary}`
        : 'Not Disclosed',
      jobType: job.job_employment_type || 'Full-time',
      postedDate: job.job_posted_at_datetime_utc,
      applyUrl: job.job_apply_link || '#'
    }));

    res.json({ success: true, data: jobs });

  } catch (error) {
    console.error('SEARCH ERROR:', error.response?.data || error.message);
    next(error);
  }
});

router.get('/saved', protect, async (req, res, next) => {
  try {
    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    const savedJobs = await prisma.savedJob.findMany({
      where: { userId: req.user.id },
      orderBy: { savedAt: 'desc' }
    });
    
    // Map 'url' to 'applyUrl' so frontend JobCard works properly
    const formattedJobs = savedJobs.map(job => ({
      ...job,
      applyUrl: job.url
    }));
    
    res.json({ success: true, data: formattedJobs });
  } catch (error) {
    next(error);
  }
});

router.post('/save', protect, async (req, res, next) => {
  try {
    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    const { jobId, title, company, location, applyUrl, url } = req.body;

    if (!jobId) {
      return res.status(400).json({ error: 'Job ID is required' });
    }

    const existingJob = await prisma.savedJob.findFirst({
      where: { userId: req.user.id, jobId: String(jobId) }
    });

    if (existingJob) {
      return res.status(400).json({ error: 'Job already saved' });
    }

    const savedJob = await prisma.savedJob.create({
      data: {
        userId: req.user.id,
        jobId: String(jobId),
        title: title || '',
        company: company || '',
        location: location || '',
        url: applyUrl || url || ''
      }
    });

    res.status(201).json({ success: true, data: savedJob });
  } catch (error) {
    next(error);
  }
});

router.delete('/saved/:id', protect, async (req, res, next) => {
  try {
    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    const { id } = req.params;

    const savedJob = await prisma.savedJob.findFirst({
      where: { userId: req.user.id, id }
    });

    if (!savedJob) {
      return res.status(404).json({ error: 'Saved job not found' });
    }

    await prisma.savedJob.delete({
      where: { id: savedJob.id }
    });

    res.json({ success: true, message: 'Job removed from saved list' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;