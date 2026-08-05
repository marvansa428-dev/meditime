import { createClient } from '@/lib/supabase/server'
import EditMedicationForm from '@/components/EditMedicationForm'
import { redirect, notFound } from 'next/navigation'

export default async function EditMedicationPage({ params }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('nom, prenom')
    .eq('id', user.id)
    .single()

  const { data: medication, error } = await supabase
    .from('medications')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !medication) {
    notFound()
  }

  return <EditMedicationForm medication={medication} profile={profile} />
}