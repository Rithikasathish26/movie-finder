import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (movie) => set({ favorites: [...get().favorites, movie] }),
      removeFavorite: (id) => 
        set({ favorites: get().favorites.filter((m) => m.id !== id) }),
      isFavorite: (id) => get().favorites.some((m) => m.id === id),
    }),
    { name: 'movie-favorites' } // Key used in localStorage
  )
);