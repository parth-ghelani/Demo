import { useState, useEffect } from 'react';
import { getTrending, getPopular, getTopRated, getRecommended } from '../api';
import MovieCard from '../components/MovieCard';
import HeroSection from '../components/HeroSection';
import { Loader2 } from 'lucide-react';

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    trending: [],
    popular: [],
    topRated: [],
    recommended: [],
    featured: null
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trending, popular, topRated, recommended] = await Promise.all([
          getTrending(),
          getPopular(),
          getTopRated(),
          getRecommended()
        ]);

        setData({
          trending,
          popular,
          topRated,
          recommended,
          featured: popular[0]
        });
      } catch (error) {
        console.error("Failed to fetch movies", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-imdb animate-spin" />
      </div>
    );
  }

  const sections = [
    { title: "Recommended for You", movies: data.recommended },
    { title: "Trending Now", movies: data.trending },
    { title: "Popular Movies", movies: data.popular },
    { title: "Top Rated", movies: data.topRated },
  ];

  return (
    <div>
      <HeroSection featuredMovie={data.featured} />

      {sections.map((section, idx) => (
        <div key={idx} className="mb-12">
          <h2 className="text-2xl font-bold mb-6 border-l-4 border-imdb pl-3">
            {section.title}
          </h2>
          <div className="flex overflow-x-auto gap-6 pb-4 hide-scrollbar snap-x">
            {section.movies.map(movie => (
              <div key={movie.id} className="snap-start shrink-0">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HomePage;
