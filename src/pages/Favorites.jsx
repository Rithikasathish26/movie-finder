import { useFavoritesStore } from '../store/useFavoritesStore';
import MovieCard from '../components/MovieCard';
import { HeartCrack } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Favorites() {
  const favorites = useFavoritesStore((state) => state.favorites);

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <HeartCrack className="w-20 h-20 text-gray-300 dark:text-gray-700 mb-6" />
        <h2 className="text-3xl font-bold mb-4">No favorites yet</h2>
        <p className="text-gray-500 mb-8 max-w-md">
          You haven't saved any movies to your favorites list. Explore movies and tap the heart icon to save them here.
        </p>
        <Link 
          to="/" 
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-colors"
        >
          Discover Movies
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
        Your Favorites 
        <span className="text-sm font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-3 py-1 rounded-full">
          {favorites.length}
        </span>
      </h1>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {favorites.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}