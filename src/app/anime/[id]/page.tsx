import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  getAnimeById,
  getAnimeCharacters,
  getAnimeRecommendations,
  Anime,
} from "@/lib/jikan";
import AnimeCard from "@/components/AnimeCard";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const animeData = await getAnimeById(parseInt(params.id));
  const anime = animeData.data;

  return {
    title: `${anime.title} - Ren`,
    description:
      anime.synopsis?.substring(0, 160) || "Anime details and information.",
    openGraph: {
      title: anime.title,
      description: anime.synopsis?.substring(0, 160),
      images: [anime.images.jpg.large_image_url],
    },
  };
}

export default async function AnimeDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const animeId = parseInt(params.id);

  const [animeData, charactersData, recommendationsData] = await Promise.all([
    getAnimeById(animeId),
    getAnimeCharacters(animeId),
    getAnimeRecommendations(animeId),
  ]);

  const anime = animeData.data;
  const characters = charactersData.data.slice(0, 10);
  const recommendations = recommendationsData.data.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-1">
          <div className="aspect-[3/4] relative rounded-lg overflow-hidden">
            <Image
              src={anime.images.jpg.large_image_url}
              alt={anime.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="lg:col-span-2">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {anime.title}
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Type</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {anime.type}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Episodes
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {anime.episodes || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Score</p>
              <div className="flex items-center">
                <svg
                  className="w-4 h-4 text-yellow-400 mr-1"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {anime.score || "N/A"}
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Year</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {anime.year || "N/A"}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Genres
            </p>
            <div className="flex flex-wrap gap-2">
              {anime.genres.map((genre) => (
                <span
                  key={genre.mal_id}
                  className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>
          </div>

          {anime.studios.length > 0 && (
            <div className="mb-6">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Studios
              </p>
              <div className="flex flex-wrap gap-2">
                {anime.studios.map((studio) => (
                  <span
                    key={studio.mal_id}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm"
                  >
                    {studio.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Synopsis Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Synopsis
        </h2>
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {anime.synopsis || "No synopsis available."}
          </p>
        </div>
      </section>

      {/* Characters Section */}
      {characters.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Characters
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {characters.map((character) => (
              <div
                key={character.character.mal_id}
                className="flex-shrink-0 w-32 text-center"
              >
                <div className="aspect-square relative rounded-lg overflow-hidden mb-2">
                  <Image
                    src={character.character.images.jpg.image_url}
                    alt={character.character.name}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2">
                  {character.character.name}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recommendations Section */}
      {recommendations.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Recommendations
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {recommendations.map((rec) => (
              <AnimeCard key={rec.mal_id} anime={rec} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
