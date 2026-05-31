import { NavLink } from 'react-router-dom';

export default function NavBar({ onLogout }) {
  return (
    <nav className="bg-amber-600 text-slate-100 px-4 py-3 shadow">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-lg font-semibold">EPMS</div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <NavLink to="/employees" className={({ isActive }) => isActive ? 'rounded px-3 py-2 bg-indigo-900' : 'rounded px-3 py-2 hover:bg-indigo-800'}>Employees</NavLink>
          <NavLink to="/departments" className={({ isActive }) => isActive ? 'rounded px-3 py-2 bg-indigo-900' : 'rounded px-3 py-2 hover:bg-indigo-800'}>Departments</NavLink>
          <NavLink to="/salaries" className={({ isActive }) => isActive ? 'rounded px-3 py-2 bg-indigo-900' : 'rounded px-3 py-2 hover:bg-indigo-800'}>Salaries</NavLink>
          <NavLink to="/reports" className={({ isActive }) => isActive ? 'rounded px-3 py-2 bg-indigo-900' : 'rounded px-3 py-2 hover:bg-indigo-800'}>Reports</NavLink>
          <button type="button" onClick={onLogout} className="rounded bg-emerald-600 px-3 py-2 text-sm font-medium hover:bg-emerald-500">Logout</button>
        </div>
      </div>
    </nav>
  );
}
