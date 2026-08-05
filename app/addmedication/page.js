import { createClient } from '@/lib/supabase/server'
import AddMedicationForm from '@/components/AddMedicationForm'
import { redirect } from 'next/navigation'

export default async function AddMedicationPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('nom, prenom')
    .eq('id', user.id)
    .single()

  return <AddMedicationForm profile={profile} />
}

