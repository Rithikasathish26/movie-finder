import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Calendar, Heart } from 'lucide-react';
import { api, getImageUrl } from '../utils/api';
import { useFavoritesStore } from '../store/useFavoritesStore';

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const { isFavorite, addFavorite, removeFavorite } = useFavoritesStore();
  const favorite = isFavorite(Number(id));

  useEffect(() => {
    api.getMovieDetails(id)
      .then(setMovie)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="animate-pulse h-96 bg-gray-200 dark:bg-gray-800 rounded-xl" />;
  if (!movie) return <div className="text-center py-20">Movie not found.</div>;

  const toggleFavorite = () => favorite ? removeFavorite(movie.id) : addFavorite(movie);

  return (
    <div className="animate-in fade-in duration-500">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 mb-6 hover:text-blue-500 transition-colors">
        <ArrowLeft className="w-5 h-5" /> Back
      </button>

      <div className="relative rounded-2xl overflow-hidden bg-gray-900 shadow-2xl">
        {/* Backdrop */}
        <div className="absolute inset-0 opacity-30">
          <img 
            src={getImageUrl(movie.backdrop_path, 'original')} 
            alt="Backdrop" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative flex flex-col md:flex-row gap-8 p-8 md:p-12 z-10 text-white">
          <img 
            src={getImageUrl(movie.poster_path)} 
            alt={movie.title} 
            className="w-64 rounded-xl shadow-lg border border-gray-700 hidden md:block"
          />
          
          <div className="flex-1 space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{movie.title}</h1>
              <p className="text-xl text-gray-300 italic">{movie.tagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
              <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-md">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span>{movie.vote_average.toFixed(1)} Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-400" />
                <span>{movie.runtime} min</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-gray-400" />
                <span>{movie.release_date}</span>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Synopsis</h3>
              <p className="text-gray-300 leading-relaxed max-w-3xl">{movie.overview}</p>
            </div>

            <div className="flex gap-2 flex-wrap">
              {movie.genres.map(g => (
                <span key={g.id} className="px-3 py-1 bg-white/10 rounded-full text-sm backdrop-blur-md border border-white/20">
                  {g.name}
                </span>
              ))}
            </div>

            <button 
              onClick={toggleFavorite}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg hover:-translate-y-1 ${
                favorite ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-white text-gray-900 hover:bg-gray-200'
              }`}
            >
              <Heart className={`w-5 h-5 ${favorite ? 'fill-white' : ''}`} />
              {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
          </div>
        </div>
      </div>
      
      {/* Cast Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Top Cast</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {movie.credits?.cast?.slice(0, 6).map(actor => (
            <div key={actor.id} className="text-center">
              <img 
                src={getImageUrl(actor.profile_path, 'w185')} 
                alt={actor.name} 
                className="w-full aspect-[2/3] object-cover rounded-xl mb-2 bg-gray-200 dark:bg-gray-800"
              />
              <p className="font-semibold text-sm line-clamp-1">{actor.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">{actor.character}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}