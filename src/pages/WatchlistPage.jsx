import React, { useState } from 'react';
import MovieList from '../components/MovieList';
import { BookmarkMinus } from 'lucide-react';
import { Link } from 'react-router-dom';

const WatchlistPage = () => {
  const [watchlist] = useState(() => {
    return JSON.parse(localStorage.getItem('watchlist')) || [];
  });

  if (watchlist.length === 0) {
    return (
      <div className="min-h-screen bg-bg-dark flex flex-col items-center justify-center text-center px-4">
        <div className="bg-bg-card p-8 rounded-2xl border border-gray-800 shadow-2xl max-w-md w-full">
          <BookmarkMinus className="w-20 h-20 text-gray-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Your Watchlist is Empty</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Looks like you haven't added any movies to your watchlist yet. Explore our collection and find something great to watch!
          </p>
          <Link
            to="/"
            className="inline-block bg-brand-yellow text-black font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-all hover:scale-105"
          >
            Explore Movies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-dark py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center gap-4 mb-8">
          <BookmarkMinus className="w-8 h-8 text-brand-yellow" />
          <h1 className="text-3xl md:text-4xl font-bold text-white">Your Watchlist</h1>
          <span className="bg-gray-800 text-gray-300 py-1 px-3 rounded-full text-sm font-medium border border-gray-700 ml-auto">
            {watchlist.length} {watchlist.length === 1 ? 'Movie' : 'Movies'}
          </span>
        </div>

        <MovieList movies={watchlist} />
      </div>
    </div>
  );
};

export default WatchlistPage;
