import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import WatchlistPage from './pages/WatchlistPage';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans bg-bg-dark text-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movie/:id" element={<MovieDetailsPage />} />
            <Route path="/watchlist" element={<WatchlistPage />} />
          </Routes>
        </main>

        {/* Simple Footer */}
        <footer className="bg-bg-card border-t border-gray-800 py-6 text-center text-gray-400">
          <p>© {new Date().getFullYear()} MovieDB Clone. Built for demonstration.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
