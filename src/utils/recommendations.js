/**
 * Simple recommendation logic
 * 1. Filter out the current movie
 * 2. Find movies that share at least one genre
 * 3. Sort by the number of shared genres, then by rating
 * 4. Return the top N movies
 */
export const getRecommendations = (allMovies, currentMovie, limit = 5) => {
  if (!allMovies || !currentMovie) return [];

  const recommendations = allMovies
    .filter(movie => movie.id !== currentMovie.id)
    .map(movie => {
      // Calculate how many genres match
      const sharedGenres = movie.genres.filter(genre =>
        currentMovie.genres.includes(genre)
      ).length;

      return { ...movie, sharedGenres };
    })
    // Filter out movies with 0 shared genres (optional, but helps keep it relevant)
    .filter(movie => movie.sharedGenres > 0)
    // Sort by shared genres (descending), then by rating (descending)
    .sort((a, b) => {
      if (b.sharedGenres !== a.sharedGenres) {
        return b.sharedGenres - a.sharedGenres;
      }
      return b.rating - a.rating;
    });

  return recommendations.slice(0, limit);
};
