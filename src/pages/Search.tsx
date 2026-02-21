import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchOMDb } from "../services/omdb";
import { Movie } from "../types";
import { MovieCard } from "../components/MovieCard";
import { Loader } from "../components/Loader";
import { motion } from "motion/react";
import { Search as SearchIcon } from "lucide-react";

export function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query) {
      setLoading(true);
      searchOMDb(query).then((data) => {
        setResults(data);
        setLoading(false);
      });
    }
  }, [query]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 px-4 md:px-12 pb-20"
    >
      <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <SearchIcon className="h-8 w-8 text-indigo-500" />
        Results for "{query}"
      </h1>

      {loading ? (
        <Loader />
      ) : results.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {results.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500">
          <SearchIcon className="h-16 w-16 mb-4 opacity-20" />
          <p className="text-xl">No movies found.</p>
          <p className="text-sm">Try searching for something else.</p>
        </div>
      )}
    </motion.div>
  );
}
