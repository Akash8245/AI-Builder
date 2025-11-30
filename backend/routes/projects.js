const express = require('express');
const Project = require('../models/Project');
const { generateWebsite, editWebsite } = require('../services/geminiService');
const auth = require('../middleware/auth');

const router = express.Router();

// Function to get frontend URL dynamically from request or env
function getFrontendUrl(req) {
  // Try to get from request headers (Origin or Referer)
  const origin = req.headers.origin || req.headers.referer;
  if (origin) {
    try {
      const url = new URL(origin);
      return `${url.protocol}//${url.host}`;
    } catch (e) {
      // Invalid URL, continue to fallbacks
    }
  }

  // Fallback to environment variables
  return (
    process.env.FRONTEND_APP_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.FRONTEND_URL ||
    process.env.NEXT_PUBLIC_FRONTEND_URL ||
    'http://localhost:3000'
  );
}

function randomSlug(prefix = '') {
  const base = prefix
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 30);
  const unique = Math.random().toString(36).substring(2, 8);
  return [base || 'site', unique].join('-');
}

// Get all projects for user
router.get('/', auth, async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .select('_id title prompt slug createdAt updatedAt published publishedSlug lastPublishedAt');
    res.json(projects);
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single project
router.get('/:slug', auth, async (req, res) => {
  try {
    const project = await Project.findOne({ 
      slug: req.params.slug,
      userId: req.user.userId 
    });
    
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    
    res.json(project);
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new project
router.post('/', auth, async (req, res) => {
  try {
    const { prompt, title } = req.body;

    if (!prompt) {
      return res.status(400).json({ message: 'Prompt is required' });
    }

    // Generate website using Gemini
    const htmlContent = await generateWebsite(prompt);

    // Generate slug
    const slug = `${Date.now()}-${Math.random().toString(36).substring(7)}`;

    // Create project
    const project = new Project({
      userId: req.user.userId,
      title: title || prompt.substring(0, 50),
      prompt,
      htmlContent,
      slug
    });

    await project.save();

    res.status(201).json({
      _id: project._id,
      slug: project.slug,
      title: project.title,
      published: project.published,
      publishedSlug: project.publishedSlug,
    });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ message: error.message || 'Failed to create project' });
  }
});

// Delete project
router.delete('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await Project.deleteOne({ _id: req.params.id });
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Chat-based edits
router.post('/:id/chat', auth, async (req, res) => {
  try {
    const { instruction } = req.body;
    if (!instruction || !instruction.trim()) {
      return res.status(400).json({ message: 'Instruction is required' });
    }

    const project = await Project.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    project.chatHistory = project.chatHistory || [];

    const updatedHtml = await editWebsite(project.htmlContent, instruction.trim());

    project.htmlContent = updatedHtml;
    project.chatHistory.push({ role: 'user', message: instruction.trim() });
    project.chatHistory.push({
      role: 'assistant',
      message: `Updated the website based on: "${instruction.trim()}"`,
    });
    await project.save();

    res.json({
      htmlContent: project.htmlContent,
      chatHistory: project.chatHistory.slice(-10),
      projectId: project._id,
    });
  } catch (error) {
    console.error('Chat edit error:', error);
    res.status(500).json({ message: error.message || 'Failed to update project' });
  }
});

// Publish project
router.post('/:id/publish', auth, async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (!project.htmlContent) {
      return res.status(400).json({ message: 'Project has no content to publish' });
    }

    if (!project.publishedSlug) {
      let slug = randomSlug(project.title);
      // ensure uniqueness
      // eslint-disable-next-line no-constant-condition
      while (await Project.findOne({ publishedSlug: slug })) {
        slug = randomSlug(project.title);
      }
      project.publishedSlug = slug;
    }

    project.published = true;
    project.lastPublishedAt = new Date();
    await project.save();

    const frontendUrl = getFrontendUrl(req);
    const shareUrl = `${frontendUrl.replace(/\/$/, '')}/p/${project.publishedSlug}`;

    res.json({
      published: true,
      slug: project.publishedSlug,
      shareUrl,
    });
  } catch (error) {
    console.error('Publish error:', error);
    res.status(500).json({ message: error.message || 'Failed to publish project' });
  }
});

module.exports = router;

