import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';
import { getImageUrl } from '../utils/api';
import { useFavoritesStore } from '../store/useFavoritesStore';

export default function MovieCard({ movie }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavoritesStore();
  const favorite = isFavorite(movie.id);

  const toggleFavorite = (e) => {
    e.preventDefault(); // Prevent navigating to movie details
    favorite ? removeFavorite(movie.id) : addFavorite(movie);
  };

  return (
    <Link to={`/movie/${movie.id}`} className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800 flex flex-col h-full">
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-200 dark:bg-gray-700">
        <img 
          src={getImageUrl(movie.poster_path)} 
          alt={movie.title}
          loading="lazy"
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <button 
          onClick={toggleFavorite}
          className="absolute top-3 right-3 p-2 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-colors"
        >
          <Heart className={`w-5 h-5 ${favorite ? 'fill-red-500 text-red-500' : 'text-white'}`} />
        </button>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-lg line-clamp-1 mb-1">{movie.title}</h3>
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mt-auto">
          <span>{movie.release_date?.split('-')[0] || 'N/A'}</span>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>{movie.vote_average?.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}