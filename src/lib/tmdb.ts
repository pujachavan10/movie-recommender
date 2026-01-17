import axios from 'axios';
import type { Movie, MovieDetails, TMDbResponse, Genre } from '@/types/movie';

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Image URL helpers
export const getImageUrl = (path: string | null, size: 'w200' | 'w300' | 'w500' | 'w780' | 'original' = 'w500') => {
  if (!path) return '/placeholder-movie.png';
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

// Fetch trending movies
export const getTrendingMovies = async (timeWindow: 'day' | 'week' = 'week'): Promise<Movie[]> => {
  try {
    const response = await fetch(
      `${BASE_URL}/trending/movie/${timeWindow}?api_key=${API_KEY}`,
      { next: { revalidate: 3600 } }
    );
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return [];
  }
};

// Fetch popular movies
export const getPopularMovies = async (page: number = 1): Promise<TMDbResponse<Movie>> => {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`,
    { next: { revalidate: 3600 } }
  );
  return response.json();
};

// Search movies
export const searchMovies = async (query: string, page: number = 1): Promise<TMDbResponse<Movie>> => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
  );
  return response.json();
};

// Fetch movie details
export const getMovieDetails = async (movieId: number): Promise<MovieDetails> => {
  const response = await fetch(
    `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits,keywords,similar`,
    { next: { revalidate: 3600 } }
  );
  return response.json();
};

// Fetch all genres
export const getGenres = async (): Promise<Genre[]> => {
  const response = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`,
    { next: { revalidate: 86400 } }
  );
  const data = await response.json();
  return data.genres;
};