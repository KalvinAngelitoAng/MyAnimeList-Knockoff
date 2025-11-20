import { getCache, setCache } from './cache'

const JIKAN_BASE_URL = 'https://api.jikan.moe/v4'

interface JikanResponse<T> {
  data: T
  pagination?: {
    last_visible_page: number
    has_next_page: boolean
  }
}

export interface Anime {
  mal_id: number
  title: string
  images: {
    jpg: {
      image_url: string
      large_image_url: string
    }
  }
  type: string
  episodes: number
  score: number
  popularity: number
  status: string
  genres: Array<{
    mal_id: number
    name: string
  }>
  synopsis: string
  year: number
  studios: Array<{
    mal_id: number
    name: string
  }>
}

export interface Character {
  character: {
    mal_id: number
    name: string
    images: {
      jpg: {
        image_url: string
      }
    }
  }
}

async function fetchWithCache<T>(url: string): Promise<T> {
  const cached = getCache<T>(url)
  if (cached) {
    return cached
  }

  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data = await response.json()
    setCache(url, data)
    return data
  } catch (error) {
    console.error('Fetch error:', error)
    throw error
  }
}

export async function getTopAnime(page: number = 1, limit: number = 25): Promise<JikanResponse<Anime[]>> {
  const url = `${JIKAN_BASE_URL}/top/anime?page=${page}&limit=${limit}`
  return fetchWithCache(url)
}

export async function getAnimeById(id: number): Promise<{ data: Anime }> {
  const url = `${JIKAN_BASE_URL}/anime/${id}`
  return fetchWithCache(url)
}

export async function getAnimeCharacters(id: number): Promise<JikanResponse<Character[]>> {
  const url = `${JIKAN_BASE_URL}/anime/${id}/characters`
  return fetchWithCache(url)
}

export async function getAnimeRecommendations(id: number): Promise<JikanResponse<Anime[]>> {
  const url = `${JIKAN_BASE_URL}/anime/${id}/recommendations`
  return fetchWithCache(url)
}

export async function searchAnime(query: string, page: number = 1): Promise<JikanResponse<Anime[]>> {
  const url = `${JIKAN_BASE_URL}/anime?q=${encodeURIComponent(query)}&page=${page}`
  return fetchWithCache(url)
}