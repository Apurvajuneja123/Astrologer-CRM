import { useAuth } from '../context/AuthContext';
import Button from './Button';

function Navbar({ onMenuToggle }) {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar__left">
        <button className="navbar__menu-btn" onClick={onMenuToggle} aria-label="Toggle menu">
          ☰
        </button>
        <h1 className="navbar__title">Astrologer CRM</h1>
      </div>
      <div className="navbar__right">
        <span className="navbar__user">Welcome, {user?.name || 'Astrologer'}</span>
        <Button variant="outline" size="small" onClick={logout}>
          Logout
        </Button>
      </div>
    </header>
  );
}

export default Navbar;
