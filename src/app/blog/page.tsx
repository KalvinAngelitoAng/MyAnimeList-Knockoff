import { Metadata } from "next";
import { supabase } from "@/lib/db";
import BlogCard from "@/components/BlogCard";

export const metadata: Metadata = {
  title: "Blog - Ren",
  description: "Read my latest blog posts and articles.",
};

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  tags: string[];
  created_at: string;
}

async function getBlogPosts(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from("blog")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching blog posts:", error);
    return [];
  }

  return data || [];
}

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
        Blog
      </h1>

      <div className="space-y-8">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">
            No blog posts found.
          </p>
        </div>
      )}
    </div>
  );
}
