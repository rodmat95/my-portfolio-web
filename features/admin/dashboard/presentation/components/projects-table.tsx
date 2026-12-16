"use client"

import Link from "next/link"
import { Button } from "@/shared-ui/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared-ui/components/ui/table"
import { Plus, Pencil, Trash } from "lucide-react"
import { deleteProject, toggleProjectFeatured } from "@/app/(admin)/admin/projects/actions"
import { useLanguage } from "@/core/shared/context/language-context"
import { Switch } from "@/shared-ui/components/ui/switch"
import { useTransition } from "react"
import { toast } from "@/shared-ui/components/ui/sileo"

// * [TYPE] Project definition
interface Project {
  id: number
  title: string
  category: string
  featured: boolean
  created_at: string
}

// * [UI] Admin Projects Table Component
export function ProjectsTable({ projects }: { projects: Project[] | null }) {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('admin.projectsView.title')}</h1>
          <p className="text-muted-foreground">{t('admin.projectsView.subtitle')}</p>
        </div>
        <Button asChild>
          <Link href="/admin/projects/new">
            <Plus className="mr-2 size-4" />
            {t('admin.projectsView.add')}
          </Link>
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('admin.projectsView.table.title')}</TableHead>
              <TableHead>{t('admin.projectsView.table.category')}</TableHead>
              <TableHead>{t('admin.projectsView.table.featured')}</TableHead>
              <TableHead className="text-right">{t('admin.projectsView.table.actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects?.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.title}</TableCell>
                <TableCell>{project.category}</TableCell>
                <TableCell>
                  <FeaturedToggle project={project} />
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" asChild title={t('admin.projectsView.table.edit')}>
                      <Link href={`/admin/projects/${project.id}`}>
                        <Pencil className="size-4" />
                        <span className="sr-only">Edit</span>
                      </Link>
                    </Button>
                    <DeleteButton id={project.id} title={project.title} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {!projects?.length && (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">
                  {t('admin.projectsView.table.empty')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

function DeleteButton({ id, title }: { id: number; title: string }) {
  const { t } = useLanguage()
  const [isPending, startTransition] = useTransition()

  const handleDelete = () => {
    const confirmMessage = t('admin.projectsView.confirmDelete') || `¿Estás seguro de que deseas eliminar el proyecto "${title}"?`
    if (!confirm(confirmMessage)) return

    startTransition(async () => {
      const deletePromise = async () => {
        const result = await deleteProject(id.toString()) as any
        if (result?.error) {
          throw new Error(result.error)
        }
        return result
      }

      await toast.promise(deletePromise(), {
        loading: {
          title: "Eliminando...",
          description: `Eliminando el proyecto "${title}".`
        },
        success: {
          title: "Proyecto eliminado",
          description: `El proyecto "${title}" ha sido eliminado correctamente.`
        },
        error: (err: any) => ({
          title: "Error al eliminar",
          description: err.message || "No se pudo eliminar el proyecto."
        })
      })
    })
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className="text-destructive hover:text-destructive"
      title={t('admin.projectsView.table.delete')}
      onClick={handleDelete}
      disabled={isPending}
    >
      <Trash className="size-4" />
      <span className="sr-only">Delete</span>
    </Button>
  )
}

function FeaturedToggle({ project }: { project: Project }) {
  const [isPending, startTransition] = useTransition()

  const handleToggle = (checked: boolean) => {
    startTransition(async () => {
      const actionPromise = async () => {
        const result = await toggleProjectFeatured(project.id, checked)
        if (result?.error) {
          throw new Error(result.error)
        }
        return result
      }

      await toast.promise(actionPromise(), {
        loading: {
          title: "Actualizando...",
          description: `Actualizando estado de destacado para "${project.title}".`
        },
        success: {
          title: "Proyecto actualizado",
          description: `"${project.title}" ahora ${checked ? 'está destacado' : 'ya no está destacado'}.`
        },
        error: (err: any) => ({
          title: "Error al actualizar",
          description: err.message || "No se pudo cambiar el estado de destacado."
        })
      })
    })
  }

  return (
    <Switch
      checked={project.featured}
      onCheckedChange={handleToggle}
      disabled={isPending}
    />
  )
}