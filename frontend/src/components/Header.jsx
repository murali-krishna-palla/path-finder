import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary">
          🚀 PathFinder
        </Link>

        {/* Mobile menu button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-6 items-center">
          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-primary transition">Dashboard</Link>
              <Link to="/explore" className="hover:text-primary transition">Explore</Link>
              <Link to="/roadmap" className="hover:text-primary transition">Roadmap</Link>
              <Link to="/profile" className="hover:text-primary transition">Profile</Link>
              <span className="text-sm text-gray-600">{user.email}</span>
              <button 
                onClick={handleLogout}
                className="btn-primary"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-primary transition">Login</Link>
              <Link to="/signup" className="btn-primary">Sign Up</Link>
            </>
          )}
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="absolute top-16 left-0 right-0 bg-white shadow-lg md:hidden">
            <div className="flex flex-col gap-4 p-4">
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link>
                  <Link to="/explore" onClick={() => setIsOpen(false)}>Explore</Link>
                  <Link to="/roadmap" onClick={() => setIsOpen(false)}>Roadmap</Link>
                  <Link to="/profile" onClick={() => setIsOpen(false)}>Profile</Link>
                  <button 
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="btn-primary w-full"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
                  <Link to="/signup" onClick={() => setIsOpen(false)} className="btn-primary">Sign Up</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
