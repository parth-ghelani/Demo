import { Link } from 'react-router-dom';
import { PlayCircle, Info } from 'lucide-react';

const HeroSection = ({ featuredMovie }) => {
  if (!featuredMovie) return null;

  return (
    <div className="relative w-full h-[60vh] md:h-[80vh] rounded-2xl overflow-hidden shadow-2xl mb-12 group">
      <img
        src={featuredMovie.backdrop}
        alt={featuredMovie.title}
        className="absolute inset-0 w-full h-full object-cover object-top filter brightness-50 transition-transform duration-1000 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f1014] via-[#0f1014]/50 to-transparent" />

      <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full md:w-2/3">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg tracking-tight">
          {featuredMovie.title}
        </h1>
        <div className="flex items-center gap-4 text-gray-300 mb-6 text-sm md:text-base font-semibold">
          <span className="bg-imdb text-black px-2 py-1 rounded font-bold">{featuredMovie.rating.toFixed(1)} IMDb</span>
          <span>{featuredMovie.year}</span>
          <span>{featuredMovie.runtime} min</span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">{featuredMovie.genres.join(', ')}</span>
        </div>
        <p className="text-gray-200 text-lg mb-8 line-clamp-3 md:line-clamp-4 max-w-3xl drop-shadow-md">
          {featuredMovie.overview}
        </p>
        <div className="flex gap-4">
          <Link
            to={`/movie/${featuredMovie.id}`}
            className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold hover:bg-gray-200 transition-colors"
          >
            <PlayCircle className="w-5 h-5 md:w-6 md:h-6" />
            Watch Trailer
          </Link>
          <Link
            to={`/movie/${featuredMovie.id}`}
            className="flex items-center gap-2 bg-gray-800/80 hover:bg-gray-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold transition-colors border border-gray-600"
          >
            <Info className="w-5 h-5 md:w-6 md:h-6" />
            More Info
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
