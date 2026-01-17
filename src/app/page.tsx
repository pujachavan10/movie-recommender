import { getTrendingMovies, getImageUrl } from '@/lib/tmdb';
import Image from 'next/image';

export default async function Home() {
  const movies = await getTrendingMovies('week');

  return (
    <main className="min-h-screen bg-gray-950 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8">Trending Movies This Week</h1>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {movies.slice(0, 10).map((movie) => (
            <div key={movie.id} className="group cursor-pointer">
              <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-gray-800 shadow-lg">
                {movie.poster_path ? (
                  <Image
                    src={getImageUrl(movie.poster_path, 'w500')}
                    alt={movie.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    No Image
                  </div>
                )}
              </div>
              <div className="mt-2">
                <h3 className="font-semibold line-clamp-2 text-sm md:text-base">{movie.title}</h3>
                <div className="flex items-center gap-2 mt-1 text-xs md:text-sm text-gray-400">
                  <span>⭐ {movie.vote_average.toFixed(1)}</span>
                  <span>•</span>
                  <span>{movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}