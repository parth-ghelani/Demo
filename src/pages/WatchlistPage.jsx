import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';
import { BookmarkMinus } from 'lucide-react';
import { Link } from 'react-router-dom';

const WatchlistPage = () => {
  const { watchlist } = useWatchlist();

  return (
    <div className="py-8 min-h-[60vh]">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-800">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          Your Watchlist
          <span className="text-sm bg-gray-800 px-3 py-1 rounded-full text-gray-400 font-semibold align-middle">
            {watchlist.length}
          </span>
        </h1>
      </div>

      {watchlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-32 text-gray-500 gap-4">
          <BookmarkMinus className="w-24 h-24 mb-4 text-gray-700" />
          <h2 className="text-2xl font-semibold">Your Watchlist is empty</h2>
          <p className="text-gray-400">Save movies to keep track of what you want to watch.</p>
          <Link
            to="/"
            className="mt-6 bg-imdb text-black px-8 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors"
          >
            Browse Movies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {watchlist.map((movie) => (
            <div key={movie.id} className="w-full h-full">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WatchlistPage;
