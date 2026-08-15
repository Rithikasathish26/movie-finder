import { MOCK_MOVIES, MOCK_GENRES } from '../data/mockMovies';

export const api = {
  getMovies: async (genreId, sortBy = 'popularity.desc') => {
    let results = [...MOCK_MOVIES];
    
    if (genreId) {
      results = results.filter(m => m.genre_ids.includes(Number(genreId)));
    }

    if (sortBy === 'vote_average.desc') {
      results.sort((a, b) => b.vote_average - a.vote_average);
    } else if (sortBy === 'primary_release_date.desc') {
      results.sort((a, b) => new Date(b.release_date) - new Date(a.release_date));
    }

    return { results };
  },
  
  searchMovies: async (query) => {
    const q = query.toLowerCase();
    const results = MOCK_MOVIES.filter(m => 
      m.title.toLowerCase().includes(q) || m.overview.toLowerCase().includes(q)
    );
    return { results };
  },
  
  getMovieDetails: async (id) => {
    const movie = MOCK_MOVIES.find(m => m.id === Number(id));
    if (!movie) throw new Error('Movie not found');
    return movie;
  },
  
  getGenres: async () => {
    return { genres: MOCK_GENRES };
  }
};

export const getImageUrl = (path) => {
  return path || 'https://via.placeholder.com/500x750?text=No+Image';
};