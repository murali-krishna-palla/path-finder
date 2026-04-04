const Task = require('../models/Task');

const getTodaysTasks = async (userId) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const tasks = await Task.find({
      userId,
      dueDate: { $gte: today, $lt: tomorrow }
    }).sort({ priority: -1, dueDate: 1 });

    return tasks;
  } catch (err) {
    throw new Error('Error fetching today\'s tasks: ' + err.message);
  }
};

const getTasksByCareer = async (userId, career) => {
  try {
    const tasks = await Task.find({ userId, career }).sort({ dueDate: 1 });
    return tasks;
  } catch (err) {
    throw new Error('Error fetching career tasks: ' + err.message);
  }
};

const getUpcomingTasks = async (userId, days = 7) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const futureDate = new Date(today);
    futureDate.setDate(futureDate.getDate() + days);

    const tasks = await Task.find({
      userId,
      dueDate: { $gte: today, $lt: futureDate },
      isCompleted: false
    }).sort({ dueDate: 1 });

    return tasks;
  } catch (err) {
    throw new Error('Error fetching upcoming tasks: ' + err.message);
  }
};

const getCompletedTasks = async (userId, career = null) => {
  try {
    let query = { userId, isCompleted: true };
    if (career) query.career = career;

    const tasks = await Task.find(query).sort({ completedDate: -1 });
    return tasks;
  } catch (err) {
    throw new Error('Error fetching completed tasks: ' + err.message);
  }
};

const createTask = async (userId, taskData) => {
  try {
    const task = new Task({
      userId,
      ...taskData
    });
    await task.save();
    return task;
  } catch (err) {
    throw new Error('Error creating task: ' + err.message);
  }
};

const createTasksFromRoadmap = async (userId, roadmapData) => {
  try {
    const tasks = [];
    const roadmapArray = roadmapData.roadmap || [];
    const startDate = new Date();

    roadmapArray.forEach((step, index) => {
      const dueDate = new Date(startDate);
      dueDate.setDate(dueDate.getDate() + (index + 1) * 7);

      const task = {
        userId,
        title: `Master ${step.skill}`,
        description: step.suggestion || `Learn ${step.skill} at ${step.level} level`,
        career: roadmapData.career,
        roadmapPhase: step.step,
        priority: step.level === 'Advanced' ? 'High' : step.level === 'Intermediate' ? 'Medium' : 'Low',
        dueDate,
        category: 'Learning',
        estimatedHours: step.level === 'Advanced' ? 20 : step.level === 'Intermediate' ? 15 : 10,
        tags: [roadmapData.domain || 'General', step.level]
      };

      tasks.push(task);
    });

    const createdTasks = await Task.insertMany(tasks);
    return createdTasks;
  } catch (err) {
    throw new Error('Error creating roadmap tasks: ' + err.message);
  }
};

const updateTask = async (taskId, updateData) => {
  try {
    const task = await Task.findByIdAndUpdate(
      taskId,
      { ...updateData, updatedAt: new Date() },
      { new: true }
    );
    return task;
  } catch (err) {
    throw new Error('Error updating task: ' + err.message);
  }
};

const completeTask = async (taskId) => {
  try {
    const task = await Task.findByIdAndUpdate(
      taskId,
      {
        isCompleted: true,
        completedDate: new Date(),
        updatedAt: new Date()
      },
      { new: true }
    );
    return task;
  } catch (err) {
    throw new Error('Error completing task: ' + err.message);
  }
};

const deleteTask = async (taskId) => {
  try {
    await Task.findByIdAndDelete(taskId);
    return { success: true };
  } catch (err) {
    throw new Error('Error deleting task: ' + err.message);
  }
};

const getTaskStats = async (userId, career = null) => {
  try {
    let query = { userId };
    if (career) query.career = career;

    const total = await Task.countDocuments(query);
    const completed = await Task.countDocuments({ ...query, isCompleted: true });
    const pending = total - completed;

    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      totalTasks: total,
      completedTasks: completed,
      pendingTasks: pending,
      completionPercentage
    };
  } catch (err) {
    throw new Error('Error fetching task stats: ' + err.message);
  }
};

module.exports = {
  getTodaysTasks,
  getTasksByCareer,
  getUpcomingTasks,
  getCompletedTasks,
  createTask,
  createTasksFromRoadmap,
  updateTask,
  completeTask,
  deleteTask,
  getTaskStats
};
