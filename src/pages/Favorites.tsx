import { useFavorites } from "../context/FavoritesContext";
import { MovieCard } from "../components/MovieCard";
import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function Favorites() {
  const { favorites } = useFavorites();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 px-4 md:px-12 pb-20"
    >
      <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <Heart className="h-8 w-8 text-red-500 fill-red-500" />
        My Favorites
      </h1>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {favorites.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500">
          <Heart className="h-16 w-16 mb-4 opacity-20" />
          <p className="text-xl">No favorites yet.</p>
          <p className="text-sm">Start adding movies you love!</p>
        </div>
      )}
    </motion.div>
  );
}
