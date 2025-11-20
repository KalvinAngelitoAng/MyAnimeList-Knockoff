import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimeCard from "@/components/AnimeCard";
import ProjectCard from "@/components/ProjectCard";
import BlogCard from "@/components/BlogCard";
import { getTopAnime } from "@/lib/jikan";
import { supabase } from "@/lib/db";

export const metadata: Metadata = {
  title: "Home - Ren",
  description:
    "Welcome to my personal portfolio website with anime tracking functionality.",
};

async function getLatestProject() {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error) {
    console.error("Error fetching latest project:", error);
    return null;
  }

  return data;
}

async function getLatestBlogPost() {
  const { data, error } = await supabase
    .from("blog")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error) {
    console.error("Error fetching latest blog post:", error);
    return null;
  }

  return data;
}

export default async function Home() {
  const topAnimeData = await getTopAnime(1, 3);
  const latestProject = await getLatestProject();
  const latestBlogPost = await getLatestBlogPost();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Hi, I'm Ren — Developer & Anime Enthusiast
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Building digital experiences and tracking anime adventures
            </p>
            <div className="flex gap-4">
              <Link
                href="/portfolio"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                View Portfolio
              </Link>
              <Link
                href="/animelist"
                className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Anime List
              </Link>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center">
              <div className="w-72 h-72 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center">
                <span className="text-6xl">👨‍💻</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Skills
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { name: "React", icon: "⚛️" },
            { name: "Next.js", icon: "▲" },
            { name: "TypeScript", icon: "📘" },
            { name: "Node.js", icon: "🟢" },
            { name: "Python", icon: "🐍" },
            { name: "TailwindCSS", icon: "🎨" },
          ].map((skill) => (
            <div
              key={skill.name}
              className="rounded-lg shadow-md hover:-translate-y-1 transition-all duration-200 bg-white dark:bg-gray-800 p-6 text-center"
            >
              <div className="text-3xl mb-2">{skill.icon}</div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Project */}
      {latestProject && (
        <section className="py-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Latest Project
          </h2>
          <ProjectCard project={latestProject} />
        </section>
      )}

      {/* Top 3 Favorite Anime */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Top 3 Favorite Anime
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topAnimeData.data.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      </section>

      {/* Latest Blog Post */}
      {latestBlogPost && (
        <section className="py-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Latest Blog Post
          </h2>
          <BlogCard post={latestBlogPost} />
        </section>
      )}
    </div>
  );
}
