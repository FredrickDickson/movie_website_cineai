import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { getOMDbMovie, searchOMDb } from "../services/omdb";
import { Movie } from "../types";
import { Loader } from "../components/Loader";
import { motion } from "motion/react";
import { Star, Calendar, Clock, Play, Plus, ThumbsUp, Share2, X } from "lucide-react";
import { MovieCard } from "../components/MovieCard";
import { useFavorites } from "../context/FavoritesContext";
import { cn } from "../lib/utils";

export function MovieDetail() {
  const { id } = useParams();
  const location = useLocation();
  const [movie, setMovie] = useState<Movie | null>(location.state?.movie || null);
  const [similar, setSimilar] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(!location.state?.movie);
  const [showTrailer, setShowTrailer] = useState(false);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    const fetchDetails = async () => {
      if (id) {
        // If we don't have the movie from state, or if we want to refresh details
        if (!movie || movie.id !== id) {
          setLoading(true);
          const data = await getOMDbMovie(id);
          setMovie(data);
          setLoading(false);
        }
        
        // Fetch similar movies (simulated by searching for the same genre or director)
        if (movie) {
           // Use the first genre to find similar movies
           const genre = movie.genres[0];
           if (genre) {
             const similarData = await searchOMDb(genre);
             setSimilar(similarData.filter(m => m.id !== movie.id).slice(0, 5));
           }
        }
      }
    };
    
    fetchDetails();
  }, [id, movie?.id]); // Depend on ID and movie.id to avoid loops but ensure updates

  if (loading) return <Loader />;
  if (!movie) return <div>Movie not found</div>;

  const liked = isFavorite(movie.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-zinc-950 pb-20"
    >
      {/* Hero Backdrop */}
      <div className="relative h-[70vh] w-full">
        <div className="absolute inset-0">
          <img
            src={movie.posterUrl && movie.posterUrl !== "N/A" ? movie.posterUrl : `https://picsum.photos/seed/${movie.backdropSeed}/1920/1080`}
            alt={movie.title}
            className="h-full w-full object-cover opacity-50 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 w-full px-4 md:px-12 pb-12 flex flex-col md:flex-row items-end gap-8">
          {/* Poster on top of backdrop for detail view */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="hidden md:block w-64 flex-shrink-0 rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10"
          >
             <img
              src={movie.posterUrl && movie.posterUrl !== "N/A" ? movie.posterUrl : `https://picsum.photos/seed/${movie.posterSeed}/400/600`}
              alt={movie.title}
              className="w-full h-auto object-cover"
            />
          </motion.div>

          <div className="flex-1">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl md:text-6xl font-black text-white mb-4"
            >
              {movie.title}
            </motion.h1>
            
            <div className="flex items-center gap-6 text-gray-300 mb-8">
              <div className="flex items-center gap-2 text-green-400 font-bold">
                <Star className="h-5 w-5 fill-current" />
                {movie.rating.toFixed(1)}
              </div>
              <span>{movie.year}</span>
              <span>{movie.duration}</span>
              <span className="border border-gray-500 px-2 rounded text-sm">HD</span>
            </div>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setShowTrailer(true)}
                className="flex items-center gap-2 rounded-lg bg-white px-8 py-3 font-bold text-black hover:scale-105 transition-transform"
              >
                <Play className="h-5 w-5 fill-black" />
                Play Trailer
              </button>
              <button 
                onClick={() => liked ? removeFavorite(movie.id) : addFavorite(movie)}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-8 py-3 font-bold transition-colors border",
                  liked ? "bg-red-600 border-red-600 text-white" : "bg-white/10 border-white/20 text-white hover:bg-white/20"
                )}
              >
                {liked ? "Remove from Favorites" : "Add to Favorites"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-12 grid md:grid-cols-[2fr_1fr] gap-12 mt-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">{movie.overview}</p>

          <h2 className="text-2xl font-bold text-white mb-4">Cast</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
             {movie.cast?.map((actor, i) => (
               <div key={i} className="flex-shrink-0 w-32">
                 <div className="h-32 w-32 rounded-full overflow-hidden bg-gray-800 mb-2">
                   <img 
                     src={`https://picsum.photos/seed/${actor.imageSeed || i}/200`} 
                     alt={actor.name}
                     className="h-full w-full object-cover"
                   />
                 </div>
                 <p className="text-white font-medium text-center text-sm">{actor.name}</p>
                 <p className="text-gray-500 text-center text-xs">{actor.role}</p>
               </div>
             )) || <p className="text-gray-500">Cast info unavailable</p>}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white mb-4">Details</h2>
          <div className="space-y-4 text-gray-300">
            <div>
              <span className="block text-gray-500 text-sm">Director</span>
              {movie.director}
            </div>
            <div>
              <span className="block text-gray-500 text-sm">Genres</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {movie.genres.map(g => (
                  <span key={g} className="px-2 py-1 bg-white/10 rounded text-xs text-white">
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-12 mt-16">
        <h2 className="text-2xl font-bold text-white mb-6">More Like This</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {similar.map((m, i) => (
            <MovieCard key={m.id} movie={m} index={i} />
          ))}
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-white/10">
            <button 
              onClick={() => setShowTrailer(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${movie.trailerId || 'dQw4w9WgXcQ'}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}
