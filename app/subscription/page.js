import { createClient } from '@/lib/supabase/server'
import SubscriptionPage from '@/components/SubscriptionPage'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function Subscription() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('nom, prenom')
    .eq('id', user.id)
    .single()

  return <SubscriptionPage profile={profile} />
}