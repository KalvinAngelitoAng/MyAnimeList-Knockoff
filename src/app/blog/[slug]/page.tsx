import { Metadata } from 'next'
import { supabase } from '@/lib/db'
import { notFound } from 'next/navigation'

async function getBlogPost(slug: string) {
  const { data, error } = await supabase
    .from('blog')
    .select('*')
    .eq('slug', slug)
    .single()
  
  if (error) {
    console.error('Error fetching blog post:', error)
    return null
  }
  
  return data
}

function generateTableOfContents(content: string) {
  const headings = content.match(/^###?\s+(.+)$/gm) || []
  return headings.map(heading => {
    const level = heading.startsWith('###') ? 3 : 2
    const text = heading.replace(/^#+\s+/, '')
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    return { level, text, id }
  })
}

function renderMarkdown(content: string) {
  // Simple markdown to HTML conversion
  return content
    .replace(/^###\s+(.+)$/gm, '<h3 class="text-xl font-semibold mt-6 mb-3 text-gray-900 dark:text-white">$1</h3>')
    .replace(/^##\s+(.+)$/gm, '<h2 class="text-2xl font-bold mt-8 mb-4 text-gray-900 dark:text-white">$1</h2>')
    .replace(/^#\s+(.+)$/gm, '<h1 class="text-3xl font-bold mt-8 mb-4 text-gray-900 dark:text-white">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
    .replace(/`(.+?)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm font-mono">$1</code>')
    .replace(/^-\s+(.+)$/gm, '<li class="ml-4">$1</li>')
    .replace(/\n/g, '<br>')
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getBlogPost(params.slug)
  
  if (!post) {
    return {
      title: 'Post Not Found - Ren',
    }
  }
  
  return {
    title: `${post.title} - Ren`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getBlogPost(params.slug)

  if (!post) {
    notFound()
  }

  const tableOfContents = generateTableOfContents(post.content)
  const formattedDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article className="prose prose-lg dark:prose-invert max-w-none">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {post.title}
          </h1>
          <div className="flex items-center text-gray-600 dark:text-gray-400 mb-4">
            <time dateTime={post.created_at}>{formattedDate}</time>
          </div>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag: string, index: number) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {tableOfContents.length > 0 && (
          <nav className="mb-8 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <h2 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Table of Contents</h2>
            <ul className="space-y-2">
              {tableOfContents.map((item, index) => (
                <li key={index} className={item.level === 3 ? 'ml-4' : ''}>
                  <a href={`#${item.id}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div 
          className="text-gray-700 dark:text-gray-300 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
        />
      </article>
    </div>
  )
}