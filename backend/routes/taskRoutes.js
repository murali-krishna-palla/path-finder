const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const taskService = require('../services/taskService');

// Get today's tasks
router.get('/tasks/today', authMiddleware, async (req, res) => {
  try {
    const tasks = await taskService.getTodaysTasks(req.userId);
    res.json({ success: true, tasks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get upcoming tasks (next 7 days by default)
router.get('/tasks/upcoming', authMiddleware, async (req, res) => {
  try {
    const days = req.query.days || 7;
    const tasks = await taskService.getUpcomingTasks(req.userId, parseInt(days));
    res.json({ success: true, tasks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get tasks by career
router.get('/tasks/career/:career', authMiddleware, async (req, res) => {
  try {
    const tasks = await taskService.getTasksByCareer(req.userId, req.params.career);
    res.json({ success: true, tasks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get completed tasks
router.get('/tasks/completed', authMiddleware, async (req, res) => {
  try {
    const career = req.query.career || null;
    const tasks = await taskService.getCompletedTasks(req.userId, career);
    res.json({ success: true, tasks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get task stats
router.get('/tasks/stats', authMiddleware, async (req, res) => {
  try {
    const career = req.query.career || null;
    const stats = await taskService.getTaskStats(req.userId, career);
    res.json({ success: true, stats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create task
router.post('/tasks', authMiddleware, async (req, res) => {
  try {
    const task = await taskService.createTask(req.userId, req.body);
    res.status(201).json({ success: true, task });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create tasks from roadmap
router.post('/tasks/from-roadmap', authMiddleware, async (req, res) => {
  try {
    const tasks = await taskService.createTasksFromRoadmap(req.userId, req.body);
    res.status(201).json({ success: true, tasks: tasks.length, message: `Created ${tasks.length} tasks from roadmap` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update task
router.put('/tasks/:taskId', authMiddleware, async (req, res) => {
  try {
    const task = await taskService.updateTask(req.params.taskId, req.body);
    res.json({ success: true, task });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mark task as complete
router.put('/tasks/:taskId/complete', authMiddleware, async (req, res) => {
  try {
    const task = await taskService.completeTask(req.params.taskId);
    res.json({ success: true, task });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete task
router.delete('/tasks/:taskId', authMiddleware, async (req, res) => {
  try {
    await taskService.deleteTask(req.params.taskId);
    res.json({ success: true, message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
