"use client"
import Link from 'next/link';
import { useRouter } from 'next/navigation';
export default function CTASection() {
  const router = useRouter();
  return (
    <section className = "max-w-5xl mx-auto px-8 py-10" >
      <div className="bg-teal-700 text-white rounded-3xl p-12 text-center space-y-8 shadow-xl">
        <h2 className="text-3xl font-extrabold tracking-tight max-w-xl mx-auto">
          Prêt à reprendre le contrôle sur votre traitement ?
        </h2>
        <p className="text-teal-100 max-w-md mx-auto text-sm">
          Rejoignez des milliers de patients qui font confiance à notre plateforme pour suivre leur traitement en toute sécurité.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => router.push('/login')}
            className="px-6 py-3 bg-white text-teal-800 rounded-full font-semibold text-sm hover:bg-teal-50 transition-colors">
            Commencer gratuitement
          </button>
          <button className="px-6 py-3 border border-teal-500 text-white rounded-full font-medium text-sm hover:bg-teal-600 transition-colors">
            📳 Nous contacter
          </button>
        </div>
      </div>
   </section>
    )
}