const express = require('express');
const Project = require('../models/Project');

const router = express.Router();

router.get('/:slug', async (req, res) => {
  try {
    const project = await Project.findOne({
      publishedSlug: req.params.slug,
      published: true,
    });

    if (!project) {
      return res.status(404).json({ message: 'Published site not found' });
    }

    res.json({
      title: project.title,
      htmlContent: project.htmlContent,
      updatedAt: project.updatedAt,
      lastPublishedAt: project.lastPublishedAt,
    });
  } catch (error) {
    console.error('Public site error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

