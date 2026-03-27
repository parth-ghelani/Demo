import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieList from '../components/MovieList';
import moviesData from '../data/movies.json';

const HomePage = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search');

  const [movies] = useState(moviesData);

  // Derive categories from the local dataset
  const trendingMovies = [...movies].sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 6);
  const popularMovies = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const recommendedMovies = [...movies].filter(m => m.rating > 8.5).slice(0, 10);

  // Handle Search
  const searchResults = searchQuery
    ? movies.filter(movie => movie.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <div className="min-h-screen bg-bg-dark pb-12">
      {/* Hero Section */}
      {!searchQuery && (
        <div className="relative w-full h-[50vh] min-h-[400px] mb-12">
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/60 to-transparent z-10" />
          <img
            src={movies[0].posterUrl}
            alt="Hero Movie"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute bottom-0 left-0 right-0 p-8 z-20 max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 shadow-sm">{movies[0].title}</h1>
            <p className="text-lg text-gray-200 max-w-2xl line-clamp-3 mb-6">
              {movies[0].overview}
            </p>
            <button className="bg-brand-yellow text-black font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-colors">
              Watch Trailer
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pt-8">
        {searchQuery ? (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-300">
              Search Results for: <span className="text-white">"{searchQuery}"</span>
            </h2>
            <MovieList movies={searchResults} />
          </div>
        ) : (
          <div className="space-y-12">
            <MovieList title="Trending Now" movies={trendingMovies} />
            <MovieList title="Popular & Highly Rated" movies={popularMovies} />
            <MovieList title="Recommended for You" movies={recommendedMovies} />
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
