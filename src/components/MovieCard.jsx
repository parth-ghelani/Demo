import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Calendar } from 'lucide-react';

const MovieCard = ({ movie }) => {
  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group bg-bg-card rounded-lg overflow-hidden shadow-lg border border-gray-800 hover:border-brand-yellow/50 transition-all duration-300 hover:scale-[1.02] flex flex-col h-full"
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1">
          <Star className="w-4 h-4 text-brand-yellow fill-brand-yellow" />
          <span className="text-sm font-bold text-white">{movie.rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-lg text-white mb-2 line-clamp-1 group-hover:text-brand-yellow transition-colors">
          {movie.title}
        </h3>

        <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
          <Calendar className="w-4 h-4" />
          <span>{movie.releaseYear}</span>
        </div>

        <p className="text-gray-400 text-sm line-clamp-3 mt-auto">
          {movie.overview}
        </p>
      </div>
    </Link>
  );
};

export default MovieCard;
