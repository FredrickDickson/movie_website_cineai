import { useEffect, useState } from "react";
import { Hero } from "../components/Hero";
import { Section } from "../components/Section";
import { Loader } from "../components/Loader";
import { getOMDbTrending, getOMDbTopRated, searchOMDb } from "../services/omdb";
import { Movie } from "../types";
import { motion } from "motion/react";

export function Home() {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [actionMovies, setActionMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // OMDb doesn't have a "trending" endpoint, so we simulate it with search queries
      const [trendingData, topRatedData, actionData] = await Promise.all([
        getOMDbTrending(),
        getOMDbTopRated(),
        searchOMDb("Action"), // Simulate "Now Playing" or Genre
      ]);
      setTrending(trendingData);
      setTopRated(topRatedData);
      setActionMovies(actionData);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20"
    >
      <Hero movie={trending[0]} />
      
      <div className="relative z-10 -mt-32 space-y-4">
        <Section title="Trending Now" movies={trending.slice(1)} />
        <Section title="Top Rated Classics" movies={topRated} />
        <Section title="Action Hits" movies={actionMovies} />
      </div>
    </motion.div>
  );
}
