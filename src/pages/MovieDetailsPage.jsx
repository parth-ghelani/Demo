import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieById, getSimilarMovies, getRecommended } from '../api';
import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';
import { Star, BookmarkPlus, BookmarkCheck, Play, Loader2 } from 'lucide-react';

const MovieDetailsPage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  const { isInWatchlist, addToWatchlist, removeFromWatchlist, getMovieRating, rateMovie } = useWatchlist();

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      try {
        const data = await getMovieById(id);
        setMovie(data);
        const similarMovies = await getSimilarMovies(data);
        setSimilar(similarMovies);

        // Also fetch global recommendations
        const recommendedMovies = await getRecommended();
        // Filter out current movie and similar movies from recommended
        const filteredRecommended = recommendedMovies.filter(rm =>
          rm.id !== data.id && !similarMovies.some(sm => sm.id === rm.id)
        );
        setRecommended(filteredRecommended);
      } catch (error) {
        console.error("Failed to load movie", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
    window.scrollTo(0,0);
  }, [id]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <Loader2 className="w-12 h-12 text-imdb animate-spin" />
    </div>
  );
  if (!movie) return <div className="text-center text-red-500 mt-10">Movie not found.</div>;

  const inWatchlist = isInWatchlist(movie.id);
  const userRating = getMovieRating(movie.id);

  const handleRating = (rating) => {
    rateMovie(movie.id, rating);
  };

  return (
    <div className="animate-fade-in">
      <div className="relative h-[40vh] md:h-[60vh] rounded-xl overflow-hidden shadow-2xl mb-8 group">
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover object-top filter brightness-[0.4]"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-full transition-all group-hover:scale-110">
            <Play className="w-12 h-12 text-white ml-2" />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 mb-12 relative -mt-24 md:-mt-48 z-10 px-4 md:px-8">
        <div className="w-48 md:w-72 shrink-0 self-center md:self-start">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full rounded-lg shadow-2xl border-4 border-[#0f1014]"
          />
        </div>

        <div className="flex-grow pt-4 md:pt-48">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{movie.title}</h1>
          <div className="text-gray-400 mb-6 font-medium">
            {movie.year} • {movie.runtime} min • {movie.director}
          </div>

          <div className="flex flex-wrap items-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <Star className="text-imdb w-8 h-8 fill-current" />
              <div>
                <div className="text-2xl font-bold">{movie.rating.toFixed(1)}<span className="text-gray-500 text-sm">/10</span></div>
                <div className="text-xs text-gray-500">IMDb Rating</div>
              </div>
            </div>

            <div className="flex items-center gap-2 group cursor-pointer relative">
              <Star className={`${userRating ? 'text-blue-500 fill-current' : 'text-gray-500'} w-8 h-8`} />
              <div>
                <div className="text-xl font-bold text-blue-500">
                  {userRating ? `${userRating}/10` : 'Rate'}
                </div>
                <div className="text-xs text-gray-500">Your Rating</div>
              </div>

              <div className="absolute top-full left-0 mt-2 bg-[#1a1c22] border border-gray-700 rounded-lg p-2 flex gap-1 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                {[1,2,3,4,5,6,7,8,9,10].map(r => (
                  <button key={r} onClick={() => handleRating(r)} className="hover:text-imdb hover:scale-110 p-1 transition-all">
                    <Star className={`w-5 h-5 ${userRating >= r ? 'text-imdb fill-current' : 'text-gray-600'}`} />
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => inWatchlist ? removeFromWatchlist(movie.id) : addToWatchlist(movie)}
              className={`ml-auto flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-colors ${
                inWatchlist ? 'bg-[#1a1c22] border border-gray-600 hover:bg-gray-800' : 'bg-imdb text-black hover:bg-yellow-500'
              }`}
            >
              {inWatchlist ? <BookmarkCheck className="w-5 h-5" /> : <BookmarkPlus className="w-5 h-5" />}
              {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {movie.genres.map(g => (
              <span key={g} className="px-3 py-1 bg-[#1a1c22] border border-gray-700 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors cursor-pointer">
                {g}
              </span>
            ))}
          </div>

          <div>
            <h3 className="text-xl font-bold mb-3">Overview</h3>
            <p className="text-gray-300 text-lg leading-relaxed max-w-4xl">
              {movie.overview}
            </p>
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6 border-l-4 border-imdb pl-3">Similar Movies</h2>
          <div className="flex overflow-x-auto gap-6 pb-4 hide-scrollbar snap-x">
            {similar.map(m => (
              <div key={m.id} className="snap-start shrink-0">
                <MovieCard movie={m} />
              </div>
            ))}
          </div>
        </div>
      )}

      {recommended.length > 0 && (
        <div className="mt-12 mb-8">
          <h2 className="text-2xl font-bold mb-6 border-l-4 border-imdb pl-3">Recommended for You</h2>
          <div className="flex overflow-x-auto gap-6 pb-4 hide-scrollbar snap-x">
            {recommended.map(m => (
              <div key={m.id} className="snap-start shrink-0">
                <MovieCard movie={m} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetailsPage;
