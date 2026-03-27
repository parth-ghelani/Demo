import React from 'react';
import MovieCard from './MovieCard';
import { Film } from 'lucide-react';

const MovieList = ({ title, movies }) => {
  if (!movies || movies.length === 0) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-gray-500">
        <Film className="w-16 h-16 mb-4 opacity-50" />
        <p className="text-xl font-medium">No movies found.</p>
      </div>
    );
  }

  return (
    <section className="mb-12">
      {title && (
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white relative pl-4 border-l-4 border-brand-yellow">
            {title}
          </h2>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default MovieList;
