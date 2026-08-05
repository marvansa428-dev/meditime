import { createClient } from '@/lib/supabase/server';
import HistoryJournal from '@/components/HistoryJournal';
import { redirect } from 'next/navigation';

export default async function HistoryPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('nom, prenom')
    .eq('id', user.id)
    .single()

  const { data: prises, error } = await supabase
    .from('prises')
    .select('*, medications(nom_medicament, dosage)')
    .order('date', { ascending: false })
    .order('heure_prevue', { ascending: true })
    .limit(100)

  if (error) {
    return <div className="p-6 text-red-600">Erreur lors du chargement de l'historique.</div>
  }

  return <HistoryJournal prises={prises || []} profile={profile} />
}