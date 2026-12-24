import ProfilePhoto from './ProfilePhoto';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="site-nav">
      <Link to="/" className="brand"><img width="36" height="36" src="/leaf.svg" alt="" />EcoComplaints</Link>
      <div className="nav-actions">
        {user ? <>
          <Link onClick={() => window.scrollTo(0, 0)} to={user.role === 'authority' ? '/authority' : '/dashboard'}>Dashboard</Link>
          <ProfilePhoto />
          <button onClick={handleLogout}>Logout</button>
        </> : (
          <>
            <Link to="/login">Citizen Login</Link>
            <Link to="/authority-login">Authority Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
