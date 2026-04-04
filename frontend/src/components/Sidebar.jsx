import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Home, Briefcase, Map, BarChart3, Settings, LogOut, Menu, X } from 'lucide-react';

export const Sidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  // Only show sidebar when user is authenticated
  if (!user) {
    return null;
  }

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Briefcase, label: 'Explore Careers', path: '/explore' },
    { icon: Map, label: 'Career Roadmaps', path: '/explore' },
    { icon: BarChart3, label: 'Progress', path: '/progress' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="hidden max-sm:block fixed top-20 left-4 z-40 p-2 bg-primary text-white rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 h-full w-64 text-white shadow-lg transform transition-transform duration-300 z-30 ${
          isOpen ? 'translate-x-0' : 'max-sm:-translate-x-full'
        }`}
        style={{
          background: 'linear-gradient(135deg, #4F46E5 0%, #06B6D4 50%, #8B5CF6 100%)',
        }}
      >
        <nav className="p-6 space-y-2">
          <h3 className="text-sm font-bold text-white/70 uppercase mb-4 px-4 tracking-wider">📚 Learning Hub</h3>

          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive(item.path)
                    ? 'bg-white text-primary font-semibold shadow-lg'
                    : 'text-white hover:bg-white/20 hover:translate-x-1'
                }`}
              >
                <Icon size={20} className="group-hover:scale-110 transition-transform" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="border-t border-white/20 my-4"></div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white hover:bg-red-500 transition"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 max-sm:block hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};
