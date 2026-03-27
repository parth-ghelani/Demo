import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { searchMovies } from '../api';
import MovieCard from '../components/MovieCard';
import { Loader2, SearchX } from 'lucide-react';

const useQuery = () => new URLSearchParams(useLocation().search);

const SearchPage = () => {
  const query = useQuery().get('q');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchResults = async () => {
      if (query) {
        setLoading(true);
        try {
          const movies = await searchMovies(query);
          setResults(movies);
        } catch (error) {
          console.error("Search failed", error);
        } finally {
          setLoading(false);
        }
      } else {
        setResults([]);
      }
    };
    fetchResults();
  }, [query]);

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8">
        Search Results for "{query}"
      </h1>

      {loading ? (
        <div className="flex justify-center mt-20">
          <Loader2 className="w-12 h-12 text-imdb animate-spin" />
        </div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {results.map((movie) => (
            <div key={movie.id} className="w-full h-full">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center mt-32 text-gray-500 gap-4">
          <SearchX className="w-24 h-24 mb-4 text-gray-700" />
          <h2 className="text-2xl font-semibold">No results found</h2>
          <p className="text-gray-400">Try adjusting your search or explore our popular movies.</p>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
