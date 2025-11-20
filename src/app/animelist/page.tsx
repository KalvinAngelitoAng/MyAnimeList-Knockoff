"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import SortDropdown from "@/components/SortDropdown";
import ChartGenreDistribution from "@/components/ChartGenreDistribution";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { getTopAnime, searchAnime, Anime } from "@/lib/jikan";

export default function AnimeListPage() {
  const [anime, setAnime] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("title");
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const isPageResetRef = useRef(false);

  const genreData = [
    { name: "Action", value: 25 },
    { name: "Comedy", value: 20 },
    { name: "Drama", value: 15 },
    { name: "Fantasy", value: 12 },
    { name: "Romance", value: 10 },
    { name: "Sci-Fi", value: 8 },
  ];

  useEffect(() => {
    // Skip loading if we're in a page reset to prevent flashing
    if (isPageResetRef.current) {
      isPageResetRef.current = false; // Reset the flag
      return;
    }

    loadAnime();
  }, [searchQuery, page]);

  useEffect(() => {
    // Client-side sorting when sortBy changes
    if (anime.length > 0) {
      let sortedAnime = [...anime];

      if (sortBy === "score") {
        sortedAnime.sort((a, b) => (b.score || 0) - (a.score || 0));
      } else if (sortBy === "popularity") {
        sortedAnime.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
      } else {
        sortedAnime.sort((a, b) => a.title.localeCompare(b.title));
      }

      setAnime(sortedAnime);
    }
  }, [sortBy]);

  async function loadAnime() {
    setLoading(true);

    try {
      let result;

      if (searchQuery) {
        // Use search endpoint with query and page
        result = await searchAnime(searchQuery, page);
      } else {
        // Use top anime endpoint for default discover
        result = await getTopAnime(page);
      }

      // Always replace the current list with new data
      setAnime(result.data);
      setHasNextPage(result.pagination?.has_next_page || false);
    } catch (error) {
      console.error("Error loading anime:", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Anime List
        </h1>
        <LoadingSkeleton />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
            Anime List
          </h1>

          {/* Search and Sort */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1">
              <SearchBar
                value={searchQuery}
                onSearch={(query) => {
                  // Only reset page if we're actually changing the search query
                  if (query !== searchQuery) {
                    // If we're on page > 1, reset to page 1 first and set the flag
                    if (page > 1) {
                      isPageResetRef.current = true;
                      setPage(1);
                    }
                    // Then update the search query (which will trigger fetch if page is 1)
                    setSearchQuery(query);
                  }
                }}
                placeholder="Search anime..."
              />
            </div>
            <SortDropdown
              onSort={setSortBy}
              options={[
                { value: "title", label: "Sort by Title" },
                { value: "score", label: "Sort by Score" },
                { value: "popularity", label: "Sort by Popularity" },
              ]}
              defaultValue="title"
            />
          </div>

          {/* Anime Table */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Cover
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Episodes
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Score
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {anime.map((item) => (
                    <tr
                      key={item.mal_id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Link href={`/anime/${item.mal_id}`}>
                          <div className="w-12 h-16 relative">
                            <Image
                              src={
                                item.images.jpg.image_url ||
                                item.images.jpg.large_image_url
                              }
                              alt={item.title}
                              fill
                              className="object-cover rounded"
                              sizes="48px"
                            />
                          </div>
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          href={`/anime/${item.mal_id}`}
                          className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                        >
                          {item.title}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                        {item.type}
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                        {item.episodes || "-"}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <svg
                            className="w-4 h-4 text-yellow-400 mr-1"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span className="text-gray-900 dark:text-white">
                            {item.score || "N/A"}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                        {item.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-gray-600 dark:text-gray-400">
              Page {page}
            </span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={!hasNextPage}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            <ChartGenreDistribution data={genreData} />

            <div className="rounded-lg shadow-md hover:-translate-y-1 transition-all duration-200 bg-white dark:bg-gray-800 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Statistics
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Total Completed:
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    127
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Total Hours:
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    3,048
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
