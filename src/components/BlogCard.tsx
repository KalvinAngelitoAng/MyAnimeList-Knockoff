import Link from 'next/link'

interface BlogCardProps {
  post: {
    id: string
    title: string
    slug: string
    summary: string
    tags: string[]
    created_at: string
  }
}

export default function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <Link href={`/blog/${post.slug}`}>
      <div className="rounded-lg shadow-md hover:-translate-y-1 transition-all duration-200 bg-white dark:bg-gray-800 p-6 cursor-pointer">
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
          <time dateTime={post.created_at}>{formattedDate}</time>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
          {post.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
          {post.summary}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded"
            >
              {tag}
            </span>
          ))}
        </div>
        <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
          Read More →
        </button>
      </div>
    </Link>
  )
}