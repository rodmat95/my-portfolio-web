import { createClient } from "@/core/shared/utils/supabase/server"
import { ContactTable } from "@/features/admin/dashboard/presentation/components/contact-table"

export default async function ContactPage() {
  const supabase = await createClient()
  const { data: messages } = await supabase
    .from("contact")
    .select("*")
    .order("created_at", { ascending: false })

  return <ContactTable messages={messages} />
}

