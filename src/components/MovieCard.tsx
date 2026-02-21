import { motion } from "motion/react";
import { Movie } from "../types";
import { Star, Calendar, Clock, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import { cn } from "../lib/utils";

interface MovieCardProps {
  movie: Movie;
  index: number;
}

export function MovieCard({ movie, index }: MovieCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const liked = isFavorite(movie.id);

  const toggleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (liked) removeFavorite(movie.id);
    else addFavorite(movie);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative flex-shrink-0 w-full cursor-pointer"
    >
      <Link to={`/movie/${movie.id}`} state={{ movie }}>
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-gray-800 shadow-lg ring-1 ring-white/5">
          <img
            src={`https://picsum.photos/seed/${movie.posterSeed}/400/600`}
            alt={movie.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />
          
          <div className="absolute top-2 right-2 z-10">
             <button 
               onClick={toggleLike}
               className="rounded-full bg-black/40 p-2 backdrop-blur-md hover:bg-black/60 transition-colors"
             >
               <Heart className={cn("h-4 w-4 transition-colors", liked ? "fill-red-500 text-red-500" : "text-white")} />
             </button>
          </div>

          <div className="absolute top-2 left-2 rounded-full bg-black/60 px-2 py-1 backdrop-blur-md">
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-bold text-white">{movie.rating.toFixed(1)}</span>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 w-full p-4">
            <h3 className="line-clamp-1 text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
              {movie.title}
            </h3>
            <div className="mt-1 flex items-center gap-3 text-xs text-gray-300">
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {movie.year}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {movie.duration}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {movie.genres.slice(0, 2).map((genre) => (
                <span key={genre} className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white backdrop-blur-sm">
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
