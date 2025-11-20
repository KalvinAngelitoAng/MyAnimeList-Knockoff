import { Metadata } from 'next'
import { supabase } from '@/lib/db'
import ProjectCard from '@/components/ProjectCard'

export const metadata: Metadata = {
  title: 'Portfolio - Ren',
  description: 'View my latest projects and development work.',
}

interface Project {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  created_at: string
}

async function getProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching projects:', error)
    return []
  }
  
  return data || []
}

export default async function PortfolioPage() {
  const projects = await getProjects()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">Portfolio</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      
      {projects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No projects found.</p>
        </div>
      )}
    </div>
  )
}