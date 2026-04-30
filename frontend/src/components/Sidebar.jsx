import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `block rounded-xl px-4 py-3 text-sm font-medium transition ${
      isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
    }`;

  return (
    <aside className="w-full max-w-[250px] space-y-2 rounded-3xl border border-slate-200 bg-white p-4 shadow-card lg:w-72">
      <div className="mb-4 rounded-2xl bg-slate-900 p-4 text-white">
        <h2 className="text-base font-semibold">Navigation</h2>
      </div>
      <nav className="space-y-2">
        <NavLink to="/dashboard" className={linkClass} end>
          Dashboard
        </NavLink>
        <NavLink to="/projects" className={linkClass}>
          Projects
        </NavLink>
        <NavLink to="/tasks" className={linkClass}>
          Tasks
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
