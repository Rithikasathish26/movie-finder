import { Link } from 'react-router-dom';
import { Film, Heart, Sun, Moon } from 'lucide-react';
import { useThemeStore } from '../store/useThemeStore';
import { useFavoritesStore } from '../store/useFavoritesStore';

export default function Navbar() {
  const { theme, toggleTheme } = useThemeStore();
  const favorites = useFavoritesStore((state) => state.favorites);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-blue-600 dark:text-blue-400">
          <Film className="w-6 h-6" />
          <span>MovieFinder</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link to="/favorites" className="flex items-center gap-2 font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <Heart className={`w-5 h-5 ${favorites.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
            <span className="hidden sm:inline">Favorites ({favorites.length})</span>
          </Link>
          
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </nav>
  );
}