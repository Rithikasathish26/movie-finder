import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { api } from '../utils/api';
import { useDebounce } from '../hooks/useDebounce';
import MovieCard from '../components/MovieCard';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [sortBy, setSortBy] = useState('popularity.desc');
  const [status, setStatus] = useState('loading'); // 'loading', 'success', 'error', 'empty'
  
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    api.getGenres().then(res => setGenres(res.genres)).catch(console.error);
  }, []);

  useEffect(() => {
    const fetchMovies = async () => {
      setStatus('loading');
      try {
        const data = debouncedSearch 
          ? await api.searchMovies(debouncedSearch)
          : await api.getMovies(selectedGenre, sortBy);
          
        if (data.results.length === 0) {
          setStatus('empty');
        } else {
          setMovies(data.results);
          setStatus('success');
        }
      } catch (err) {
        setStatus('error');
      }
    };
    
    fetchMovies();
  }, [debouncedSearch, selectedGenre, sortBy]);

  return (
    <div className="space-y-8">
      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for a movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-700 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-900 outline-none transition-all"
          />
        </div>
        
        {/* Disable filters while typing a search, as TMDB search API doesn't support them directly */}
        <select 
          disabled={!!search}
          value={selectedGenre} 
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-700 disabled:opacity-50 outline-none"
        >
          <option value="">All Genres</option>
          {genres.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>

        <select 
          disabled={!!search}
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-700 disabled:opacity-50 outline-none"
        >
          <option value="popularity.desc">Most Popular</option>
          <option value="vote_average.desc">Highest Rated</option>
          <option value="primary_release_date.desc">Newest</option>
        </select>
      </div>

      {/* States */}
      {status === 'loading' && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-200 dark:bg-gray-800 aspect-[2/3] rounded-xl"></div>
          ))}
        </div>
      )}

      {status === 'error' && (
        <div className="text-center py-20 text-red-500">
          <h2 className="text-2xl font-bold">Oops! Something went wrong.</h2>
          <p>Unable to fetch movies. Check your API key or connection.</p>
        </div>
      )}

      {status === 'empty' && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold mb-2">No results found</h2>
          <p className="text-gray-500">Try adjusting your search or filters.</p>
        </div>
      )}

      {status === 'success' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}