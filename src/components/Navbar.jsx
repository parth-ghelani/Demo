import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Film, Bookmark } from 'lucide-react';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/');
    }
  };

  return (
    <nav className="bg-bg-card border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-brand-yellow font-bold text-2xl hover:text-white transition-colors">
          <Film className="w-8 h-8" />
          <span className="hidden sm:block">MovieDB</span>
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-auto relative">
          <input
            type="text"
            placeholder="Search movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded-full py-2 px-4 pl-10 text-white placeholder-gray-400 focus:outline-none focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow transition-all"
          />
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </form>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-300 hover:text-brand-yellow font-medium transition-colors hidden sm:block">
            Home
          </Link>
          <Link to="/watchlist" className="flex items-center gap-2 text-gray-300 hover:text-brand-yellow font-medium transition-colors">
            <Bookmark className="w-5 h-5" />
            <span className="hidden sm:block">Watchlist</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
