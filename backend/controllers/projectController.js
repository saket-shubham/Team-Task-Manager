const Project = require('../models/Project');
const Task = require('../models/Task');
const validateObjectId = require('../utils/validateObjectId');

const createProject = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Only admins can create projects');
    }

    const { name, description, members = [] } = req.body;
    if (!name) {
      res.status(400);
      throw new Error('Project name is required');
    }

    const project = await Project.create({
      name,
      description,
      members,
      createdBy: req.user.id,
    });

    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

const getProjects = async (req, res, next) => {
  try {
    const query = req.user.role === 'admin'
      ? {}
      : {
          $or: [
            { createdBy: req.user.id },
            { members: req.user.id },
          ],
        };

    const projects = await Project.find(query)
      .populate('createdBy', 'name email role')
      .populate('members', 'name email role')
      .sort({ createdAt: -1 });

    res.json(projects);
  } catch (error) {
    next(error);
  }
};

const getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!validateObjectId(id)) {
      res.status(400);
      throw new Error('Invalid project ID');
    }

    const project = await Project.findById(id)
      .populate('createdBy', 'name email role')
      .populate('members', 'name email role');

    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    const isMember = project.members.some((member) => member._id.toString() === req.user.id);
    const isCreator = project.createdBy._id.toString() === req.user.id;
    if (req.user.role !== 'admin' && !isMember && !isCreator) {
      res.status(403);
      throw new Error('Access denied to this project');
    }

    res.json(project);
  } catch (error) {
    next(error);
  }
};

const updateProject = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Only admins can update projects');
    }

    const { id } = req.params;
    if (!validateObjectId(id)) {
      res.status(400);
      throw new Error('Invalid project ID');
    }

    const { name, description, members } = req.body;

    const project = await Project.findById(id);
    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    project.name = name || project.name;
    project.description = description !== undefined ? description : project.description;
    if (Array.isArray(members)) {
      project.members = members;
    }

    await project.save();

    const updatedProject = await Project.findById(id)
      .populate('createdBy', 'name email role')
      .populate('members', 'name email role');

    res.json(updatedProject);
  } catch (error) {
    next(error);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Only admins can delete projects');
    }

    const { id } = req.params;
    if (!validateObjectId(id)) {
      res.status(400);
      throw new Error('Invalid project ID');
    }

    const project = await Project.findById(id);
    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    await Task.deleteMany({ project: project._id });
    await project.remove();

    res.json({ message: 'Project and related tasks deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
