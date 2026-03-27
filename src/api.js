import { mockMovies } from './data/mockMovies';

// Simulate a network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getTrending = async () => {
  await delay(500);
  return [...mockMovies].sort(() => 0.5 - Math.random()).slice(0, 10);
};

export const getPopular = async () => {
  await delay(500);
  return [...mockMovies].sort((a, b) => b.rating - a.rating).slice(0, 10);
};

export const getTopRated = async () => {
  await delay(500);
  return [...mockMovies].filter(m => m.rating >= 8.5).sort((a, b) => b.rating - a.rating);
};

export const getRecommended = async () => {
  await delay(500);
  return [...mockMovies].sort(() => 0.5 - Math.random()).slice(0, 6);
};

export const getMovieById = async (id) => {
  await delay(300);
  const movie = mockMovies.find(m => m.id === parseInt(id));
  if (!movie) throw new Error("Movie not found");
  return movie;
};

export const searchMovies = async (query) => {
  await delay(500);
  if (!query) return [];
  const lowerQuery = query.toLowerCase();
  return mockMovies.filter(m =>
    m.title.toLowerCase().includes(lowerQuery) ||
    m.overview.toLowerCase().includes(lowerQuery)
  );
};

export const getSimilarMovies = async (currentMovie) => {
  await delay(500);
  if (!currentMovie || !currentMovie.genres) return [];

  // Find movies that share at least one genre
  return mockMovies
    .filter(m => m.id !== currentMovie.id) // Exclude current movie
    .filter(m => m.genres.some(g => currentMovie.genres.includes(g))) // Check for genre overlap
    .sort(() => 0.5 - Math.random()) // Shuffle
    .slice(0, 6); // Take 6
};
