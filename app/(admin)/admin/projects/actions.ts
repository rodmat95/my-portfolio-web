'use server'

import { createClient } from "@/core/shared/utils/supabase/server"
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024
const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
])
const ALLOWED_IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'avif'])

// * Verifica sesión autenticada en servidor antes de ejecutar mutaciones administrativas
async function requireAuthenticatedClient() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    return { supabase: null, error: 'Sesión no autorizada' }
  }

  return { supabase, error: null }
}

// * Valida extensión, tipo MIME y tamaño máximo de imágenes subidas al bucket
function validateImageUpload(file: File): string | null {
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return 'La imagen supera el tamaño máximo permitido de 5 MB'
  }

  const fileExt = file.name.split('.').pop()?.toLowerCase() ?? ''
  if (!ALLOWED_IMAGE_EXTENSIONS.has(fileExt) || !ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    return 'Formato de imagen no permitido. Usa JPG, PNG, WebP o AVIF'
  }

  return null
}

// Validation schema
const projectSchema = z.object({
  title: z.string().min(2, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  goal: z.string().optional(),
  technologies: z.string(), // We'll handle splitting this string in the action
  category: z.string(),
  results: z.string().optional(),
  image: z.string().optional(),
  live_url: z.string().optional(),
  repo_url: z.string().optional(),
  featured: z.coerce.boolean(),
})


// Helper to slugify title
function slugify(text: string) {
  return text.toString().toLowerCase()
    .trim()
    .replace(/\s+/g, '-')     // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-')   // Replace multiple - with single -
}

export async function createProject(formData: FormData) {
  const { supabase, error: authError } = await requireAuthenticatedClient()
  if (!supabase || authError) {
    return { error: authError ?? 'No autorizado' }
  }

  const title = formData.get('title') as string
  const techString = formData.get('technologies') as string
  const technologies = techString.split(',').map(t => t.trim()).filter(Boolean)
  const file = formData.get('image') as File

  let imageUrl = ''

  if (file && file.size > 0) {
    const validationError = validateImageUpload(file)
    if (validationError) {
      return { error: validationError }
    }

    const slug = slugify(title)
    const fileExt = file.name.split('.').pop()?.toLowerCase()
    const fileName = `${slug}-${Date.now()}.${fileExt}`
    
    // Upload to 'portfolio' bucket
    const { data: uploadData, error: uploadError } = await supabase
      .storage
      .from('portfolio')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      })

    if (uploadError) {
      return { error: `Image upload failed: ${uploadError.message}` }
    }

    // Get public URL
    const { data: { publicUrl } } = supabase
      .storage
      .from('portfolio')
      .getPublicUrl(fileName)
      
    imageUrl = publicUrl
  }

  const rawData = {
    title,
    description: formData.get('description'),
    goal: formData.get('goal'),
    technologies,
    category: formData.get('category'),
    results: formData.get('results'),
    image: imageUrl, 
    live_url: formData.get('live_url'),
    repo_url: formData.get('repo_url'),
    featured: formData.get('featured') === 'on',
  }

  const { error } = await supabase.from('projects').insert([rawData])

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/projects')
  revalidatePath('/') 
  redirect('/admin/projects')
}

export async function updateProject(id: string, formData: FormData) {
  const { supabase, error: authError } = await requireAuthenticatedClient()
  if (!supabase || authError) {
    return { error: authError ?? 'No autorizado' }
  }

  const title = formData.get('title') as string
  const techString = formData.get('technologies') as string
  const technologies = techString.split(',').map(t => t.trim()).filter(Boolean)
  const file = formData.get('image') as File
  const existingImage = formData.get('existing_image') as string

  let imageUrl = existingImage

  if (file && file.size > 0) {
    const validationError = validateImageUpload(file)
    if (validationError) {
      return { error: validationError }
    }

    const slug = slugify(title)
    const fileExt = file.name.split('.').pop()?.toLowerCase()
    const fileName = `${slug}-${Date.now()}.${fileExt}`
    
    // Upload new image
    const { error: uploadError } = await supabase
      .storage
      .from('portfolio')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      })

    if (uploadError) {
      return { error: `Image upload failed: ${uploadError.message}` }
    }

    // Get new public URL
    const { data: { publicUrl } } = supabase
      .storage
      .from('portfolio')
      .getPublicUrl(fileName)
      
    imageUrl = publicUrl
  }

  const rawData = {
    title,
    description: formData.get('description'),
    goal: formData.get('goal'),
    technologies,
    category: formData.get('category'),
    results: formData.get('results'),
    image: imageUrl,
    live_url: formData.get('live_url'),
    repo_url: formData.get('repo_url'),
    featured: formData.get('featured') === 'on',
  }

  const { error } = await supabase
    .from('projects')
    .update(rawData)
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/projects')
  revalidatePath('/')
  redirect('/admin/projects')
}

export async function deleteProject(id: string) {
  const { supabase, error: authError } = await requireAuthenticatedClient()
  if (!supabase || authError) {
    return { error: authError ?? 'No autorizado' }
  }
  
  // Optional: Delete image from storage if we wanted to be clean, 
  // but keeping it simple for now as we don't track the filename directly in DB reliably enough without parsing.
  
  const { error } = await supabase.from('projects').delete().eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/projects')
  revalidatePath('/')
}

export async function toggleProjectFeatured(id: number, featured: boolean) {
  const { supabase, error: authError } = await requireAuthenticatedClient()
  if (!supabase || authError) {
    return { error: authError ?? 'No autorizado' }
  }
  
  const { error } = await supabase
    .from('projects')
    .update({ featured })
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/projects')
  revalidatePath('/')
  return { success: true }
}

