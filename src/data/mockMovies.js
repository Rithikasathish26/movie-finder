export const MOCK_GENRES = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 18, name: "Drama" },
  { id: 35, name: "Comedy" },
  { id: 878, name: "Science Fiction" }
];

export const MOCK_MOVIES = [
  {
    id: 1,
    title: "Inception",
    tagline: "Your mind is the scene of the crime.",
    overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    release_date: "2010-07-16",
    vote_average: 8.8,
    runtime: 148,
    poster_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
    backdrop_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1000",
    genre_ids: [28, 12, 878],
    genres: [{ id: 28, name: "Action" }, { id: 12, name: "Adventure" }, { id: 878, name: "Science Fiction" }],
    credits: {
      cast: [
        { id: 101, name: "Leonardo DiCaprio", character: "Cobb", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=185" },
        { id: 102, name: "Joseph Gordon-Levitt", character: "Arthur", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=185" }
      ]
    }
  },
  {
    id: 2,
    title: "The Dark Knight",
    tagline: "Why So Serious?",
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    release_date: "2008-07-18",
    vote_average: 9.0,
    runtime: 152,
    poster_path: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500",
    backdrop_path: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1000",
    genre_ids: [28, 18],
    genres: [{ id: 28, name: "Action" }, { id: 18, name: "Drama" }],
    credits: {
      cast: [
        { id: 103, name: "Christian Bale", character: "Bruce Wayne / Batman", profile_path: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=185" },
        { id: 104, name: "Heath Ledger", character: "Joker", profile_path: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=185" }
      ]
    }
  },
  {
    id: 3,
    title: "Interstellar",
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    overview: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
    release_date: "2014-11-07",
    vote_average: 8.6,
    runtime: 169,
    poster_path: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500",
    backdrop_path: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000",
    genre_ids: [12, 18, 878],
    genres: [{ id: 12, name: "Adventure" }, { id: 18, name: "Drama" }, { id: 878, name: "Science Fiction" }],
    credits: {
      cast: [
        { id: 105, name: "Matthew McConaughey", character: "Cooper", profile_path: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=185" },
        { id: 106, name: "Anne Hathaway", character: "Brand", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=185" }
      ]
    }
  }
];