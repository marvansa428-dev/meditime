import { createClient } from '@/lib/supabase/server'
import MedicationsList from '@/components/MedicationsList'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function MedicationsPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('nom, prenom')
    .eq('id', user.id)
    .single()

  const { data: medications, error } = await supabase
    .from('medications')
    .select('*')
    .order('nom_medicament', { ascending: true })

  if (error) {
    return <div className="p-6 text-red-600">Erreur lors du chargement des médicaments.</div>
  }

  return <MedicationsList medications={medications || []} profile={profile} />
}