import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Calendar, Clock, Bookmark, PlayCircle, Info } from 'lucide-react';
import MovieList from '../components/MovieList';
import MovieCard from '../components/MovieCard';
import moviesData from '../data/movies.json';
import { getRecommendations } from '../utils/recommendations';

const MovieDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = useMemo(() => moviesData.find(m => m.id === parseInt(id)), [id]);
  const similarMovies = useMemo(() => movie ? getRecommendations(moviesData, movie) : [], [movie]);

  useEffect(() => {
    if (!movie) {
      navigate('/');
    }
  }, [movie, navigate]);

  // Derived state that doesn't need useEffect for synchronization on mount
  const watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
  const ratings = JSON.parse(localStorage.getItem('userRatings')) || {};

  const initialWatchlistState = movie ? watchlist.some(m => m.id === movie.id) : false;
  const initialRatingState = movie ? (ratings[movie.id] || 0) : 0;

  // We use keying to reset state when the movie ID changes, avoiding useEffect setStates.
  const [isInWatchlist, setIsInWatchlist] = useState(initialWatchlistState);
  const [userRating, setUserRating] = useState(initialRatingState);

  // If the movie ID changes but component doesn't unmount, keep state in sync:
  useEffect(() => {
    setIsInWatchlist(initialWatchlistState);
    setUserRating(initialRatingState);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]); // Only re-run if id changes

  const toggleWatchlist = () => {
    let savedWatchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    if (isInWatchlist) {
      savedWatchlist = savedWatchlist.filter(m => m.id !== movie.id);
    } else {
      savedWatchlist.push(movie);
    }
    localStorage.setItem('watchlist', JSON.stringify(savedWatchlist));
    setIsInWatchlist(!isInWatchlist);
  };

  const handleRating = (rating) => {
    setUserRating(rating);
    const ratings = JSON.parse(localStorage.getItem('userRatings')) || {};
    ratings[movie.id] = rating;
    localStorage.setItem('userRatings', JSON.stringify(ratings));
  };

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-dark">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-yellow"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-dark text-white pb-12">
      {/* Backdrop Header */}
      <div className="relative w-full h-[50vh] min-h-[400px]">
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/80 to-bg-dark/20 z-10" />
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover opacity-40 blur-sm"
        />

        {/* Content Overlay */}
        <div className="absolute inset-0 z-20 container mx-auto px-4 flex flex-col md:flex-row items-end pb-8 gap-8">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-48 md:w-64 lg:w-80 rounded-lg shadow-2xl border border-gray-700 hidden md:block"
          />
          <div className="flex-1 max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{movie.title}</h1>

            <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-gray-300 mb-6">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-brand-yellow fill-brand-yellow" />
                <span className="font-bold text-white text-lg">{movie.rating.toFixed(1)}</span>
                <span className="text-gray-500">/10</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Calendar className="w-5 h-5" />
                <span>{movie.releaseYear}</span>
              </div>
              <span>•</span>
              <div className="flex gap-2">
                {movie.genres.map(genre => (
                  <span key={genre} className="px-3 py-1 bg-gray-800 rounded-full text-xs font-medium border border-gray-700">
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-3xl">
              {movie.overview}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={toggleWatchlist}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
                  isInWatchlist
                    ? 'bg-gray-800 text-brand-yellow border border-gray-600 hover:bg-gray-700'
                    : 'bg-brand-yellow text-black hover:bg-yellow-400'
                }`}
              >
                <Bookmark className={`w-5 h-5 ${isInWatchlist ? 'fill-current' : ''}`} />
                {isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
              </button>

              {/* Simple User Rating System */}
              <div className="flex items-center gap-2 bg-bg-card p-3 rounded-full border border-gray-800">
                <span className="text-sm font-medium text-gray-400 mr-2">Rate:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRating(star)}
                    className="focus:outline-none transition-transform hover:scale-125"
                  >
                    <Star className={`w-6 h-6 ${userRating >= star ? 'text-brand-yellow fill-brand-yellow' : 'text-gray-600'}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          <div className="lg:col-span-2 space-y-12">
             <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-l-4 border-brand-yellow pl-3">
                  <Info className="w-6 h-6 text-brand-yellow" />
                  Storyline
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed bg-bg-card p-6 rounded-lg border border-gray-800 shadow-inner">
                  {movie.overview}
                </p>
             </section>

             <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-l-4 border-brand-yellow pl-3">
                  <PlayCircle className="w-6 h-6 text-brand-yellow" />
                  Similar Movies
                </h2>
                {similarMovies.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {similarMovies.slice(0, 4).map(sm => (
                      <div key={sm.id} onClick={() => window.scrollTo(0, 0)} className="cursor-pointer">
                        <MovieCard movie={sm} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No similar movies found.</p>
                )}
             </section>
          </div>

          <div className="space-y-8">
            <div className="bg-bg-card p-6 rounded-lg border border-gray-800">
              <h3 className="text-xl font-bold mb-4 text-brand-yellow border-b border-gray-700 pb-2">Movie Info</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex flex-col">
                  <span className="text-sm text-gray-500 uppercase tracking-wider">Release Date</span>
                  <span className="font-medium text-lg">{movie.releaseYear}</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-sm text-gray-500 uppercase tracking-wider">Genres</span>
                  <span className="font-medium">{movie.genres.join(', ')}</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-sm text-gray-500 uppercase tracking-wider">TMDB Rating</span>
                  <span className="font-medium text-lg flex items-center gap-1">
                    <Star className="w-4 h-4 text-brand-yellow fill-brand-yellow"/> {movie.rating.toFixed(1)}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
