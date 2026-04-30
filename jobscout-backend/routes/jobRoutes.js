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
      where: { userId: req.user.id }
    });
    res.json(savedJobs);
  } catch (error) {
    next(error);
  }
});

router.post('/save/:jobId', protect, async (req, res, next) => {
  try {
    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    const { jobId } = req.params;
    const { title, company, location, url } = req.body;

    const existingJob = await prisma.savedJob.findFirst({
      where: { userId: req.user.id, jobId }
    });

    if (existingJob) {
      return res.status(400).json({ error: 'Job already saved' });
    }

    const savedJob = await prisma.savedJob.create({
      data: {
        userId: req.user.id,
        jobId,
        title: title || '',
        company: company || '',
        location: location || '',
        url: url || ''
      }
    });

    res.status(201).json(savedJob);
  } catch (error) {
    next(error);
  }
});

router.delete('/unsave/:jobId', protect, async (req, res, next) => {
  try {
    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    const { jobId } = req.params;

    const savedJob = await prisma.savedJob.findFirst({
      where: { userId: req.user.id, jobId }
    });

    if (!savedJob) {
      return res.status(404).json({ error: 'Saved job not found' });
    }

    await prisma.savedJob.delete({
      where: { id: savedJob.id }
    });

    res.json({ message: 'Job removed from saved list' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;