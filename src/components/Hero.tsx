import { motion } from "motion/react";
import { Movie } from "../types";
import { Play, Info } from "lucide-react";
import { Link } from "react-router-dom";

interface HeroProps {
  movie: Movie | null;
  onMoreInfo: (movie: Movie) => void;
}

export function Hero({ movie }: HeroProps) {
  if (!movie) return <div className="h-[80vh] w-full bg-zinc-900 animate-pulse" />;

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={movie.posterUrl && movie.posterUrl !== "N/A" ? movie.posterUrl : `https://picsum.photos/seed/${movie.backdropSeed}/1920/1080`}
          alt={movie.title}
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center px-4 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-600/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm"
          >
            <span>AI FEATURED</span>
          </motion.div>
          
          <h1 className="mb-4 text-5xl md:text-7xl font-black text-white leading-tight">
            {movie.title}
          </h1>
          
          <div className="mb-6 flex items-center gap-4 text-sm font-medium text-gray-300">
             <span className="text-green-400 font-bold">{Math.round(movie.rating * 10)}% Match</span>
             <span>{movie.year}</span>
             <span className="border border-gray-500 px-1 text-xs rounded">HD</span>
             <span>{movie.duration}</span>
          </div>

          <p className="mb-8 text-lg text-gray-200 line-clamp-3 md:line-clamp-none max-w-xl">
            {movie.overview}
          </p>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 rounded-lg bg-white px-8 py-3 font-bold text-black transition-transform hover:scale-105 active:scale-95">
              <Play className="h-5 w-5 fill-black" />
              Play
            </button>
            <Link
              to={`/movie/${movie.id}`}
              className="flex items-center gap-2 rounded-lg bg-white/20 px-8 py-3 font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/30"
            >
              <Info className="h-5 w-5" />
              More Info
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
