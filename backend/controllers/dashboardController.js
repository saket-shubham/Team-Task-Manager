const Task = require('../models/Task');

const getDashboard = async (req, res, next) => {
  try {
    const baseQuery = req.user.role === 'admin'
      ? {}
      : { assignedTo: req.user.id };

    const tasks = await Task.find(baseQuery);
    const totalTasks = tasks.length;
    const pendingTasks = tasks.filter((task) => task.status === 'Pending').length;
    const completedTasks = tasks.filter((task) => task.status === 'Completed').length;
    const overdueTasks = tasks.filter((task) => task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Completed').length;

    res.json({
      totalTasks,
      pendingTasks,
      completedTasks,
      overdueTasks,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard };
