import { Link } from 'react-router-dom';
import { Star, BookmarkPlus, BookmarkCheck } from 'lucide-react';
import { useWatchlist } from '../context/WatchlistContext';

const MovieCard = ({ movie }) => {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const inWatchlist = isInWatchlist(movie.id);

  const handleWatchlistClick = (e) => {
    e.preventDefault(); // Prevent navigating to movie details
    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <div className="bg-[#1a1c22] rounded-lg overflow-hidden shadow-lg group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 w-48 shrink-0 flex flex-col h-full border border-gray-800">
      <Link to={`/movie/${movie.id}`} className="relative block overflow-hidden aspect-[2/3]">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Watchlist Bookmark overlay on image top-left */}
        <button
          onClick={handleWatchlistClick}
          className="absolute top-0 left-0 bg-black/60 hover:bg-black/80 p-2 rounded-br-lg text-white transition-colors z-10"
          title={inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
        >
          {inWatchlist ? <BookmarkCheck className="text-imdb w-6 h-6" /> : <BookmarkPlus className="w-6 h-6 hover:text-imdb" />}
        </button>
      </Link>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center gap-1 mb-2">
          <Star className="text-imdb w-4 h-4 fill-current" />
          <span className="font-bold text-sm">{movie.rating.toFixed(1)}</span>
        </div>
        <Link to={`/movie/${movie.id}`}>
          <h3 className="font-semibold text-base line-clamp-2 hover:text-imdb transition-colors min-h-[48px] leading-tight mb-2">
            {movie.title}
          </h3>
        </Link>
        <p className="text-gray-400 text-sm mt-auto line-clamp-2" title={movie.overview}>
          {movie.overview}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
