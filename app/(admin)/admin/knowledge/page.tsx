import { getPersonalKnowledgeBundle } from "@/features/shared/knowledge/data/repositories/knowledge-repository"
import { KnowledgeHubView } from "@/features/admin/knowledge/presentation/components/knowledge-hub-view"

// * [PAGE] Centro de gestión de la Base de Conocimiento Personal de Rodrigo
export default async function AdminKnowledgePage() {
  const bundle = await getPersonalKnowledgeBundle()

  return <KnowledgeHubView bundle={bundle} />
}
