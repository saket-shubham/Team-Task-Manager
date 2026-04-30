import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/axios.js';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';

const ProjectsPage = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadProjects = async () => {
    try {
      const response = await api.get('/projects');
      setProjects(response.data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not load projects');
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleCreate = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    try {
      await api.post('/projects', formData);
      setMessage('Project created successfully');
      setFormData({ name: '', description: '' });
      loadProjects();
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to create project');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <Sidebar />
        <main className="space-y-6">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-2xl font-semibold text-slate-900">Projects</h2>
            <p className="mt-2 text-sm text-slate-500">View your team’s projects. Admins can create new projects.</p>
          </section>

          {user?.role === 'admin' && (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
              <h3 className="text-lg font-semibold text-slate-900">Create a new project</h3>
              <form onSubmit={handleCreate} className="mt-5 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Project name</label>
                  <input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Project description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows="3"
                    className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <button type="submit" className="rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800">
                    Create Project
                  </button>
                  {message && <span className="text-sm text-emerald-600">{message}</span>}
                </div>
                {error && <p className="text-sm text-rose-600">{error}</p>}
              </form>
            </section>
          )}

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="text-lg font-semibold text-slate-900">Project list</h3>
            <div className="mt-6 space-y-4">
              {projects.length === 0 ? (
                <p className="text-sm text-slate-500">No projects available yet.</p>
              ) : (
                projects.map((project) => (
                  <div key={project._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h4 className="text-lg font-semibold text-slate-900">{project.name}</h4>
                        <p className="mt-2 text-sm text-slate-600">{project.description || 'No description provided.'}</p>
                      </div>
                      <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-700">
                        {project.members?.length ?? 0} members
                      </span>
                    </div>
                    <div className="mt-4 text-sm text-slate-500">
                      Created by {project.createdBy?.name || 'Unknown'} • {new Date(project.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ProjectsPage;
