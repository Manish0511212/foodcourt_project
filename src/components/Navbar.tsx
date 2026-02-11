import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Home, Tag, Search, ShoppingCart, User, MessageSquare, LogOut } from 'lucide-react';

export default function Navbar() {
  const { user, profile, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/offers', label: 'Offers', icon: Tag },
    { path: '/search', label: 'Search', icon: Search },
    { path: '/cart', label: 'Cart', icon: ShoppingCart },
    { path: '/profile', label: 'Profile', icon: User },
    { path: '/feedback', label: 'Feedback', icon: MessageSquare },
  ];

  if (profile?.role === 'admin') {
    navItems.splice(1, 0, { path: '/admin', label: 'Admin', icon: Tag });
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            {/* prefer public/logo.png if present, fallback to emoji */}
            <img src="https://img.freepik.com/free-photo/pizza-pizza-filled-with-tomatoes-salami-olives_140725-1200.jpg?semt=ais_hybrid&w=740&q=80" alt="The Food District logo" className="w-9 h-9 rounded" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
            <span className="text-2xl font-bold text-orange-500">The Food District</span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition ${
                  location.pathname === path
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-700 hover:bg-orange-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{label}</span>
              </Link>
            ))}
          </div>

          {user && (
            <button
              onClick={handleSignOut}
              className="hidden md:flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          )}
        </div>

        <div className="md:hidden flex items-center justify-around pb-2 overflow-x-auto">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center px-3 py-1 rounded-lg transition min-w-fit ${
                location.pathname === path
                  ? 'text-orange-500'
                  : 'text-gray-600'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs mt-1">{label}</span>
            </Link>
          ))}
          {user && (
            <button
              onClick={handleSignOut}
              className="flex flex-col items-center px-3 py-1 rounded-lg transition text-red-600 min-w-fit"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-xs mt-1">Logout</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
