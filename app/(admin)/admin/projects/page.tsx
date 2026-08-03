import { createClient } from "@/core/shared/utils/supabase/server"
import { ProjectsTable } from "@/features/admin/dashboard/presentation/components/projects-table"

// * [SECTION] Admin Projects Page
export default async function ProjectsPage() {
  const supabase = await createClient()
  // ? [INFO] Fetch projects from Supabase
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })

  return <ProjectsTable projects={projects} />
}

