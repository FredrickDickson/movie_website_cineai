import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { searchOMDb } from "../services/omdb";
import { Movie } from "../types";
import { MovieCard } from "../components/MovieCard";
import { Loader } from "../components/Loader";
import { motion } from "motion/react";
import { Film } from "lucide-react";

export function Genre() {
  const { name } = useParams();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (name) {
      setLoading(true);
      searchOMDb(name).then((data) => {
        setMovies(data);
        setLoading(false);
      });
    }
  }, [name]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 px-4 md:px-12 pb-20"
    >
      <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <Film className="h-8 w-8 text-indigo-500" />
        {name} Movies
      </h1>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {movies.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </div>
      )}
    </motion.div>
  );
}
