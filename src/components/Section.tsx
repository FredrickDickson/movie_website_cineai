import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ChevronRight } from "lucide-react";
import { MovieCard } from "./MovieCard";
import { Movie } from "../types";

interface SectionProps {
  title: string;
  movies: Movie[];
}

export function Section({ title, movies }: SectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  if (movies.length === 0) return null;

  return (
    <section ref={ref} className="py-8">
      <div className="mb-6 flex items-end justify-between px-4 md:px-12">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-white md:text-3xl"
        >
          {title}
        </motion.h2>
        <motion.button
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="group flex items-center gap-1 text-sm font-medium text-indigo-400 hover:text-indigo-300"
        >
          See all <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </motion.button>
      </div>

      <div className="relative">
        <div className="flex gap-4 overflow-x-auto px-4 pb-8 md:px-12 scrollbar-hide snap-x">
          {movies.map((movie, i) => (
            <div key={movie.id} className="w-[160px] md:w-[200px] flex-shrink-0 snap-start">
              <MovieCard movie={movie} index={i} />
            </div>
          ))}
        </div>
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent" />
      </div>
    </section>
  );
}
