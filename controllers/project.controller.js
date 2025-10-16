import Project from '../models/project.model.js';

// Create
export const createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all
export const getProjects = async (req, res) => {
  const projects = await Project.findAll();
  res.json(projects);
};

// Get by ID
export const getProjectById = async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
};

// Update
export const updateProject = async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  await project.update(req.body);
  res.json(project);
};

// Delete
export const deleteProject = async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  await project.destroy();
  res.json({ message: 'Project deleted' });
};
