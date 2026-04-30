import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/axios.js';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import TaskModal from '../components/TaskModal.jsx';

const statusStyles = {
  Pending: 'bg-amber-100 text-amber-800',
  'In Progress': 'bg-sky-100 text-sky-800',
  Completed: 'bg-emerald-100 text-emerald-800',
};

const TasksPage = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      const response = await api.get('/tasks');
      setTasks(response.data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to load tasks');
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await api.get('/projects');
      setProjects(response.data);
      if (response.data.length > 0 && !selectedProject) {
        setSelectedProject(response.data[0]._id);
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to load projects');
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchProjects();
  }, []);

  const handleStatusChange = async (task, nextStatus) => {
    setMessage('');
    setError('');
    try {
      await api.put(`/tasks/${task._id}`, { status: nextStatus });
      fetchTasks();
      setMessage('Task status updated successfully');
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to update task');
    }
  };

  const filteredTasks = useMemo(() => tasks, [tasks]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <Sidebar />
        <main className="space-y-6">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Tasks</h2>
                <p className="mt-2 text-sm text-slate-500">View your team assignments and update status as you work.</p>
              </div>
              {user?.role === 'admin' && (
                <button
                  type="button"
                  onClick={() => setShowModal(true)}
                  className="rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Create Task
                </button>
              )}
            </div>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <p className="text-sm text-slate-500">Select a project to assign the task when creating one.</p>
              </div>
              <div className="max-w-xs">
                <label className="block text-sm font-medium text-slate-700">Project</label>
                <select
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900"
                >
                  {projects.map((project) => (
                    <option key={project._id} value={project._id}>{project.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {message && <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">{message}</div>}
          {error && <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}

          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
            <div className="grid gap-4 p-6 sm:grid-cols-[1fr_160px] sm:items-center">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Task list</h3>
                <p className="mt-1 text-sm text-slate-500">Review open tasks and manage progress across your team.</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <tr>
                    <th className="py-4 px-4">Title</th>
                    <th className="py-4 px-4">Project</th>
                    <th className="py-4 px-4">Assignee</th>
                    <th className="py-4 px-4">Status</th>
                    <th className="py-4 px-4">Due</th>
                    <th className="py-4 px-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTasks.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="py-6 px-4 text-sm text-slate-500">No tasks available yet.</td>
                    </tr>
                  ) : (
                    filteredTasks.map((task) => (
                      <tr key={task._id} className="border-b border-slate-200">
                        <td className="py-4 px-4 font-medium text-slate-900">{task.title}</td>
                        <td className="py-4 px-4 text-slate-600">{task.project?.name || 'N/A'}</td>
                        <td className="py-4 px-4 text-slate-600">{task.assignedTo?.name || 'Unassigned'}</td>
                        <td className="py-4 px-4">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[task.status] ?? 'bg-slate-100 text-slate-800'}`}>
                            {task.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-slate-600">{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}</td>
                        <td className="py-4 px-4 space-x-2">
                          {user?.role === 'admin' || task.assignedTo?._id?.toString() === user?.id ? (
                            <select
                              value={task.status}
                              onChange={(e) => handleStatusChange(task, e.target.value)}
                              className="rounded-2xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                            >
                              <option value="Pending">Pending</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Completed">Completed</option>
                            </select>
                          ) : (
                            <span className="text-sm text-slate-500">No action</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
      <TaskModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onCreated={() => {
          fetchTasks();
          setMessage('Task created successfully');
        }}
        projectId={selectedProject}
      />
    </div>
  );
};

export default TasksPage;
