import { Movie } from "../types";
import * as AI from "./ai";

const API_KEY = process.env.OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

interface OMDbSearchResult {
  Search: {
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
  }[];
  totalResults: string;
  Response: string;
}

interface OMDbMovieDetail {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: { Source: string; Value: string }[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
}

// Helper to convert OMDb movie to our Movie type
const convertOMDbToMovie = (omdb: OMDbMovieDetail): Movie => {
  return {
    id: omdb.imdbID,
    title: omdb.Title,
    tagline: "", // OMDb doesn't provide taglines
    overview: omdb.Plot,
    rating: parseFloat(omdb.imdbRating) || 0,
    year: parseInt(omdb.Year) || 0,
    genres: omdb.Genre.split(", "),
    director: omdb.Director,
    duration: omdb.Runtime,
    posterSeed: 0, // Not used when we have a real poster
    backdropSeed: 0, // Not used
    posterUrl: omdb.Poster !== "N/A" ? omdb.Poster : undefined,
    cast: omdb.Actors.split(", ").map(name => ({ name, role: "Actor" })),
  };
};

export const searchOMDb = async (query: string): Promise<Movie[]> => {
  if (!API_KEY) {
    console.warn("OMDb API Key is missing, falling back to AI");
    return AI.searchMovies(query);
  }

  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie`);
    const data: OMDbSearchResult = await response.json();

    if (data.Response === "True") {
      // Fetch details for each movie to get full info (rating, plot, etc.)
      // Limit to first 5 to avoid hitting rate limits too hard if on free tier
      const detailedMovies = await Promise.all(
        data.Search.slice(0, 5).map(async (item) => {
          const detail = await getOMDbMovie(item.imdbID);
          return detail;
        })
      );
      return detailedMovies.filter((m): m is Movie => m !== null);
    }
    return [];
  } catch (error) {
    console.error("Error searching OMDb:", error);
    return [];
  }
};

export const getOMDbMovie = async (id: string): Promise<Movie | null> => {
  if (!API_KEY) {
    console.warn("OMDb API Key is missing, falling back to AI");
    // Try to fetch from AI cache or generate
    // We pass the ID as title as a fallback, but AI service handles ID lookup in cache
    return AI.getMovieDetails(id, id);
  }

  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
    const data: OMDbMovieDetail = await response.json();

    if (data.Response === "True") {
      return convertOMDbToMovie(data);
    }
    return null;
  } catch (error) {
    console.error("Error fetching OMDb movie:", error);
    return null;
  }
};

// Since OMDb doesn't have "trending" or "top rated" endpoints, we'll use predefined lists of IDs or search queries
// and fetch them.
const TRENDING_QUERIES = ["Avengers", "Dune", "Spider-Man", "Batman", "Inception"];
const TOP_RATED_IDS = ["tt0111161", "tt0068646", "tt0468569", "tt0109830", "tt0050083"]; // Shawshank, Godfather, Dark Knight, Forrest Gump, 12 Angry Men

export const getOMDbTrending = async (): Promise<Movie[]> => {
  if (!API_KEY) {
    console.warn("OMDb API Key is missing, falling back to AI");
    return AI.getTrendingMovies();
  }
  // Randomly pick a query to simulate trending
  const query = TRENDING_QUERIES[Math.floor(Math.random() * TRENDING_QUERIES.length)];
  return searchOMDb(query);
};

export const getOMDbTopRated = async (): Promise<Movie[]> => {
  if (!API_KEY) {
    console.warn("OMDb API Key is missing, falling back to AI");
    return AI.getTopRatedMovies();
  }
  const movies = await Promise.all(TOP_RATED_IDS.map(id => getOMDbMovie(id)));
  return movies.filter((m): m is Movie => m !== null);
};
