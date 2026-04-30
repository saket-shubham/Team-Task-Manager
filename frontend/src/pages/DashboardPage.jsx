import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/axios.js';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import StatsCard from '../components/StatsCard.jsx';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setError('');
        const [dashboardRes, tasksRes] = await Promise.all([
          api.get('/dashboard'),
          api.get('/tasks'),
        ]);
        setStats(dashboardRes.data);
        setTasks(tasksRes.data.slice(0, 6));
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load dashboard');
      }
    };
    loadDashboard();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <Sidebar />
        <main className="space-y-6">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Welcome back</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">{user?.name}</h2>
            <p className="mt-2 text-sm text-slate-500">Monitor your team tasks, project activity and overdue items in one place.</p>
          </section>

          {error && <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatsCard title="Total Tasks" value={stats?.totalTasks ?? 0} subtitle="All" accent="bg-slate-100 text-slate-900" />
            <StatsCard title="Pending Tasks" value={stats?.pendingTasks ?? 0} subtitle="Pending" accent="bg-amber-100 text-amber-800" />
            <StatsCard title="Completed Tasks" value={stats?.completedTasks ?? 0} subtitle="Completed" accent="bg-emerald-100 text-emerald-800" />
            <StatsCard title="Overdue Tasks" value={stats?.overdueTasks ?? 0} subtitle="Overdue" accent="bg-rose-100 text-rose-800" />
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Recently updated tasks</h3>
                <p className="mt-1 text-sm text-slate-500">Review progress and assigned tasks from your team.</p>
              </div>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="py-3 px-3">Title</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Project</th>
                    <th className="py-3 px-3">Assignee</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="py-4 px-3 text-sm text-slate-500">No tasks to display yet.</td>
                    </tr>
                  ) : (
                    tasks.map((task) => (
                      <tr key={task._id} className="border-b border-slate-200">
                        <td className="py-4 px-3 font-medium text-slate-900">{task.title}</td>
                        <td className="py-4 px-3 text-slate-700">{task.status}</td>
                        <td className="py-4 px-3 text-slate-600">{task.project?.name || '—'}</td>
                        <td className="py-4 px-3 text-slate-600">{task.assignedTo?.name || 'Unassigned'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
