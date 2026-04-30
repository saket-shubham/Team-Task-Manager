const Task = require('../models/Task');
const Project = require('../models/Project');
const validateObjectId = require('../utils/validateObjectId');

const createTask = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Only admins can create tasks');
    }

    const { title, description, project, assignedTo, status, dueDate } = req.body;
    if (!title || !project) {
      res.status(400);
      throw new Error('Task title and project are required');
    }

    if (!validateObjectId(project)) {
      res.status(400);
      throw new Error('Invalid project ID');
    }

    const projectExists = await Project.findById(project);
    if (!projectExists) {
      res.status(404);
      throw new Error('Project not found');
    }

    const task = await Task.create({
      title,
      description,
      project,
      assignedTo,
      status: status || 'Pending',
      dueDate,
      createdBy: req.user.id,
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const query = req.user.role === 'admin'
      ? {}
      : { assignedTo: req.user.id };

    const tasks = await Task.find(query)
      .populate('project', 'name description')
      .populate('assignedTo', 'name email role')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!validateObjectId(id)) {
      res.status(400);
      throw new Error('Invalid task ID');
    }

    const task = await Task.findById(id)
      .populate('project', 'name description')
      .populate('assignedTo', 'name email role')
      .populate('createdBy', 'name email');

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    if (req.user.role !== 'admin' && (!task.assignedTo || task.assignedTo._id.toString() !== req.user.id)) {
      res.status(403);
      throw new Error('Access denied to this task');
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!validateObjectId(id)) {
      res.status(400);
      throw new Error('Invalid task ID');
    }

    const task = await Task.findById(id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    const isAssignedUser = task.assignedTo && task.assignedTo.toString() === req.user.id;
    if (req.user.role !== 'admin' && !isAssignedUser) {
      res.status(403);
      throw new Error('Only assigned members can update task status');
    }

    const { title, description, status, assignedTo, dueDate, project } = req.body;

    if (req.user.role === 'admin') {
      if (project && !validateObjectId(project)) {
        res.status(400);
        throw new Error('Invalid project ID');
      }
      task.title = title || task.title;
      task.description = description !== undefined ? description : task.description;
      task.status = status || task.status;
      task.assignedTo = assignedTo || task.assignedTo;
      task.dueDate = dueDate || task.dueDate;
      task.project = project || task.project;
    } else {
      if (status) {
        task.status = status;
      } else {
        res.status(400);
        throw new Error('Only task status can be updated by members');
      }
    }

    await task.save();

    const updatedTask = await Task.findById(id)
      .populate('project', 'name description')
      .populate('assignedTo', 'name email role')
      .populate('createdBy', 'name email');

    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Only admins can delete tasks');
    }

    const { id } = req.params;
    if (!validateObjectId(id)) {
      res.status(400);
      throw new Error('Invalid task ID');
    }

    const task = await Task.findById(id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    await task.remove();
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
