import ParkScene from '../components/ParkScene';
import { Link } from 'react-router-dom';
import { Camera, Check, Landmark, UserRound } from 'lucide-react';

const options = [
  {
    title: 'Citizen', icon: <UserRound size={43} strokeWidth={1.85} />, path: '/login', action: 'Login as Citizen',
    description: 'Submit complaints and track their progress.',
    features: ['Upload photos', 'Track complaint status', 'View assigned worker details'],
  },
  {
    title: 'Quick Report', icon: <Camera size={43} strokeWidth={1.85} />, path: '/guest-complaint', action: 'Quick Report',
    description: 'Report an issue without creating an account.',
    features: ['No registration needed', 'Use your name and phone number', 'Attach a photo'],
  },
  {
    title: 'Authority', icon: <Landmark size={43} strokeWidth={1.85} />, path: '/authority-login', action: 'Login as Authority',
    description: 'Manage and resolve environmental complaints.',
    features: ['View all complaints', 'Assign workers', 'Update complaint status'],
  },
];

export default function Home() {
  return (
    <main className="home">
      <section className="welcome">
        <div>
          <h1>A cleaner environment<br />starts with you.</h1>
          <p>Report environmental issues, track progress and help build a healthier community.</p>
        </div>
        <div className="park"><ParkScene /></div>
      </section>
      <h2>How would you like to continue?</h2>
      <div className="choices">
        {options.map(({ title, icon, path, action, description, features }) => (
          <Link key={path} to={path} className="choice" aria-label={action}>
            <div className="choice-intro">
              <span className="symbol">{icon}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </div>
            <ul>{features.map(feature => (
              <li key={feature}><Check size={18} strokeWidth={3} />{feature}</li>
            ))}</ul>
            <span className="action">{action}</span>
          </Link>
        ))}
      </div>
      <p className="signup">New citizen? <Link to="/register">Create a free account</Link></p>
    </main>
  );
}
