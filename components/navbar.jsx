"use client"
import { ActivityIcon } from 'lucide-react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
export default function Navbar() {
  const router = useRouter();
  return (
    <header className="w-full h-20 px-8 flex items-center justify-between bg-white border-b border-gray-100">
      {/* Logo */}
      <div className="flex items-center gap-3 px-2 py-4 mb-6">
        <div className="bg-[#009688] p-1.5 rounded-lg text-white">
          <ActivityIcon className="w-5 h-5" />
        </div>
        <span className="font-bold text-xl text-teal-900">MediTime</span>
      </div>

      {/* Navigation Centrale */}
      <nav className="hidden md:flex items-center gap-9 text-sm font-medium text-gray-700">
        
        <Link href="#" className="text-teal-600 font-semibold">Fonctionnalités</Link>
        <Link href="#" className="hover:text-gray-900">À propos</Link>
        <Link href="#" className="hover:text-gray-900">Sécurité</Link>
      </nav>

      {/* Actions Droite */}
      <div className="flex items-center gap-4">

        <button
        onClick={()=>router.push('/login')}
        className="text-sm font-medium text-gray-700 hover:text-gray-950">
          Se connecter
          </button>
       <button
        onClick={()=>router.push('/login')}
        className="px-5 py-2.5 rounded-full bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 shadow-sm">
          S'enregistrer
        </button>
      </div>
    </header>

  )
}