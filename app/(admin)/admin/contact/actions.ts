'use server'

import { createClient } from "@/core/shared/utils/supabase/server"
import { revalidatePath } from 'next/cache'

export async function deleteMessage(id: number | string) {
  const supabase = await createClient()
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return { error: "Sesión no autorizada" }
  }

  const { error } = await supabase.from('contact').delete().eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/contact')
}
