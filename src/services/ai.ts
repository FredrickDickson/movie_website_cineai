import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Movie } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const movieSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    title: { type: Type.STRING },
    tagline: { type: Type.STRING },
    overview: { type: Type.STRING },
    rating: { type: Type.NUMBER },
    year: { type: Type.INTEGER },
    genres: { type: Type.ARRAY, items: { type: Type.STRING } },
    director: { type: Type.STRING },
    duration: { type: Type.STRING },
    posterSeed: { type: Type.INTEGER },
    backdropSeed: { type: Type.INTEGER },
    trailerId: { type: Type.STRING, description: "A valid YouTube video ID for the trailer (e.g. d9MyW72ELq0)" },
    cast: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          role: { type: Type.STRING },
          imageSeed: { type: Type.INTEGER },
        },
      },
    },
  },
  required: ["id", "title", "overview", "rating", "year", "genres", "director", "duration", "posterSeed", "backdropSeed"],
};

// Simple in-memory cache
const cache: Record<string, Movie[]> = {};

async function fetchWithCache(key: string, prompt: string, count: number = 10): Promise<Movie[]> {
  if (cache[key]) return cache[key];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: movieSchema,
        },
      },
    });

    const data = JSON.parse(response.text || "[]");
    cache[key] = data;
    return data;
  } catch (error) {
    console.error(`Error fetching ${key}:`, error);
    return [];
  }
}

export const getTrendingMovies = () => fetchWithCache("trending", "Generate 10 trending movies. Mix of current hits and modern classics.");
export const getTopRatedMovies = () => fetchWithCache("topRated", "Generate 10 critically acclaimed top-rated movies of all time.");
export const getNowPlayingMovies = () => fetchWithCache("nowPlaying", "Generate 10 movies that would be in theaters now or recently released.");

export const getMoviesByGenre = (genre: string) => 
  fetchWithCache(`genre_${genre}`, `Generate 10 popular ${genre} movies.`);

export const searchMovies = async (query: string): Promise<Movie[]> => {
  // Don't cache search results aggressively, or use a limited cache
  return fetchWithCache(`search_${query}`, `Search for movies matching: "${query}". Return up to 10 results.`);
};

export const getMovieDetails = async (id: string, title: string): Promise<Movie | null> => {
  // Try to find in cache first
  for (const key in cache) {
    const found = cache[key].find(m => m.id === id || m.title === title);
    if (found && found.cast) return found; // Return if we have full details
  }

  // Fetch full details if missing
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Provide detailed information for the movie "${title}" including cast and a YouTube trailer ID.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: movieSchema, // Single object, not array
      },
    });
    return JSON.parse(response.text || "null");
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return null;
  }
};

export const getSimilarMovies = (title: string) => 
  fetchWithCache(`similar_${title}`, `Recommend 5 movies similar to "${title}".`, 5);
