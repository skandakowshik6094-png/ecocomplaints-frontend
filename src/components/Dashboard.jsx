import { Link } from 'react-router-dom';
import {
  Plus, Users, LayoutDashboard, ClipboardList, Files, Clock3, RefreshCw, CircleCheck,
} from 'lucide-react';
import ParkScene from './ParkScene';

export function DashboardHero({ authority, name, children }) {
  return (
    <header className="dash-hero">
      <ParkScene />
      <div className="hero-copy">
        {children}
        <span>{authority ? 'Authority portal' : 'Citizen dashboard'}</span>
        <h1>{authority ? 'Authority Dashboard' : 'Welcome back, ' + (name || 'Citizen')}</h1>
        <p>{authority ? 'Review reports, assign workers and track resolutions.' : 'Report local issues and follow their progress.'}</p>
        <Link to={authority ? '/manage-workers' : '/submit'}>
          {authority ? <Users size={20} /> : <Plus size={20} />}
          {authority ? 'Manage Workers' : 'New Complaint'}
        </Link>
      </div>
    </header>
  );
}

export function DashboardTabs({ active, select, authority, alerts }) {
  return (
    <div className="dash-tabs">
      <button aria-pressed={active === 'dashboard'} onClick={() => select('dashboard')}>
        <LayoutDashboard size={19} />Dashboard
      </button>
      <button aria-pressed={active === 'complaints'} onClick={() => select('complaints')}>
        <ClipboardList size={19} />{authority ? 'Complaints' : 'My Complaints'}
        {alerts > 0 && <b>{alerts}</b>}
      </button>
    </div>
  );
}

export function DashboardStats({ total, counts }) {
  const metrics = [
    ['Total complaints', total, <Files />],
    ['Pending', counts.pending, <Clock3 />],
    ['In progress', counts.inProgress, <RefreshCw />],
    ['Resolved', counts.resolved, <CircleCheck />],
  ];
  return (
    <dl className="metrics">
      {metrics.map(([label, value, icon]) => (
        <div key={label}>
          <dt>{label}<span>{icon}</span></dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
