import { supabase } from "@/core/shared/lib/supabaseClient"

export interface Project {
  id: string
  title: string
  description: string
  goal: string
  technologies: string[]
  category: string
  results: string
  image: string
  live_url: string
  repo_url: string
  featured: boolean
  created_at: string
}

// Project categories for filtering - maintained in frontend
export const projectCategories = ["all", "web", "ecommerce", "desktop", "mobile", "saas"]

// Fetch all projects from Supabase
export async function getAllProjects(): Promise<Project[]> {
  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false })

    if (error) {
      console.warn("Could not load projects from Supabase:", error.message || error.details || error)
      return []
    }

    return (data as Project[]) || []
  } catch (error: any) {
    console.warn("Network error fetching projects from Supabase:", error?.message || error)
    return []
  }
}

// Fetch featured projects from Supabase
export async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("featured", true)
      .order("created_at", { ascending: false })

    if (error) {
      console.warn("Could not load featured projects from Supabase:", error.message || error.details || error)
      return []
    }

    return (data as Project[]) || []
  } catch (error: any) {
    console.warn("Network error fetching featured projects:", error?.message || error)
    return []
  }
}

// Fetch projects by category from Supabase
export async function getProjectsByCategory(category: string): Promise<Project[]> {
  if (category === "all") {
    return getAllProjects()
  }

  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("category", category)
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false })

    if (error) {
      console.warn(`Could not load projects for category ${category}:`, error)
      return []
    }

    return (data as Project[]) || []
  } catch (error: any) {
    console.warn(`Network error fetching projects for category ${category}:`, error?.message || error)
    return []
  }
}

// Fetch a single project by ID from Supabase
export async function getProjectById(id: string): Promise<Project | null> {
  try {
    const { data, error } = await supabase.from("projects").select("*").eq("id", id).single()

    if (error) {
      console.warn(`Could not load project with ID ${id}:`, error)
      return null
    }

    return (data as Project) || null
  } catch (error: any) {
    console.warn(`Network error fetching project with ID ${id}:`, error?.message || error)
    return null
  }
}
