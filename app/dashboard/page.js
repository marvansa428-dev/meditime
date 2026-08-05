import { createClient } from '@/lib/supabase/server'
import Dashboard from '@/components/Dashboard'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {

  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('nom, prenom, contact_urgence_nom, contact_urgence_telephone')
    .eq('id', user.id)
    .single()

  const { data: medications, error } = await supabase
    .from('medications')
    .select('*')
    .order('date_debut', { ascending: false })

  if (error) {
    return <div className="p-6 text-red-600">Erreur lors du chargement des médicaments.</div>
  }

  return <Dashboard medications={medications || []} profile={profile} />
}
