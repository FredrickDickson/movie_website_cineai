export interface Movie {
  id: string;
  title: string;
  tagline: string;
  overview: string;
  rating: number;
  year: number;
  genres: string[];
  director: string;
  duration: string;
  posterSeed: number;
  backdropSeed: number;
  posterUrl?: string;
  cast?: CastMember[];
  trailerId?: string; // YouTube Video ID
}

export interface CastMember {
  name: string;
  role: string;
  imageSeed?: number;
}

export interface MovieDetails extends Movie {
  similarMovies: Movie[];
}
