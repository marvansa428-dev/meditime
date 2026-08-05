"use client"
import Image from 'next/image';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
export default function Navbar() {
   const router = useRouter();
  return (<section className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
    {/* Colonne Gauche : Texte & Accroche */}
    <div className="space-y-8">
      <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-semibold tracking-wide uppercase">
        Optimisez votre traitement
      </span>
      <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
        Gérez votre santé avec <span className="text-teal-600">sérénité</span> et précision.
      </h1>
      <p className="text-gray-600 text-lg max-w-xl">
        MediTime améliore le suivi de vos traitements médicaux. Ne manquez plus jamais une prise grâce à nos rappels intelligents et un suivi de vos progrès intuitif.
      </p>
      {/* Boutons d'action */}
      <div className="flex items-center gap-4">
        <button 
         onClick={()=>router.push('/login')}
         className="px-6 py-3 rounded-full bg-teal-600 text-white font-medium hover:bg-teal-700 shadow-md">
          Démarrer maintenant →
        </button>
      </div>
      {/* Statistiques */}
      <div className="pt-6 grid grid-cols-3 gap-6 border-t border-gray-100">
        <div><h4 className="text-3xl font-bold text-gray-900">15k+</h4><p className="text-sm text-gray-500">Utilisateurs actifs</p></div>
        <div><h4 className="text-3xl font-bold text-gray-900">98%</h4><p className="text-sm text-gray-500">Taux de fidélité</p></div>
        <div><h4 className="text-3xl font-bold text-gray-900">4.5/5</h4><p className="text-sm text-gray-500">Note globale</p></div>
      </div>
    </div>

    {/* Colonne Droite */}
    <div className="relative flex justify-center items-center bg-blue-50/50 rounded-3xl p-12 aspect-square max-w-md mx-auto w-full">
      <div className="relative w-full h-full">
        <Image src="/meditime.jpg" alt="pill" fill className="object-cover rounded-xl" />
      </div>
      {/* Badge Flottant "Matin / Vendredi" */}
      <div className="absolute bottom-10 left-4 bg-white shadow-xl rounded-2xl p-4 border border-gray-50 flex items-center gap-3 animate-bounce">
        <span className="p-2 bg-green-50 text-green-600 rounded-xl text-xl">⏰</span>
        <div>
          <p className="text-xs text-gray-400 font-medium">Prochain rappel</p>
          <p className="text-sm font-bold text-gray-800">08h00 - Vendredi</p>
        </div>
      </div>
    </div>
  </section>
  )
}
