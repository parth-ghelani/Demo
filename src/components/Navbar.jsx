import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Clapperboard, Bookmark } from 'lucide-react';

const Navbar = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setQuery('');
    }
  };

  return (
    <nav className="bg-[#121212] py-4 sticky top-0 z-50 shadow-md border-b border-gray-800">
      <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-imdb text-black p-1.5 rounded-md font-extrabold text-xl tracking-tighter">
            IMDb
          </div>
          <span className="text-xl font-bold hidden md:block group-hover:text-imdb transition-colors">Clone</span>
        </Link>

        <form onSubmit={handleSearch} className="flex-grow max-w-2xl w-full mx-4 flex relative">
          <input
            type="text"
            placeholder="Search IMDb Clone"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white text-black px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-imdb"
          />
          <button type="submit" className="bg-white text-gray-500 hover:text-black px-4 py-2 rounded-r-md border-l border-gray-200 focus:outline-none">
            <Search className="w-5 h-5" />
          </button>
        </form>

        <div className="flex items-center gap-6 font-semibold">
          <Link to="/watchlist" className="flex items-center gap-2 hover:text-imdb transition-colors">
            <Bookmark className="w-5 h-5" />
            <span className="hidden md:inline">Watchlist</span>
          </Link>
          <div className="flex items-center gap-2 hover:text-imdb transition-colors cursor-pointer">
            <span className="hidden md:inline">Sign In</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
