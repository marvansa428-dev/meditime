"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ActivityIcon, Home, LayoutDashboard, Pill, History, Settings, User, LogOut, FileText } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  // Fonction utilitaire : applique le style actif si le lien correspond à la page actuelle
  const linkClass = (href, isSubLink = false) => {
    const isActive = pathname === href;
    const base = `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isSubLink ? 'pl-8' : ''}`;
    return isActive
      ? `${base} bg-teal-50 text-teal-700`
      : `${base} text-slate-600 hover:bg-slate-50`;
  };

  const isMedicamentSection = pathname === "/addmedication" || pathname.startsWith("/medications");

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between p-4">
      <div>

        <Link href="/" className="flex items-center gap-3 px-2 py-4 mb-6">
          <div className="bg-[#009688] p-1.5 rounded-lg text-white">
            <ActivityIcon className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl text-teal-900">MediTime</span>
        </Link>

        <nav className="space-y-1">
          <Link href="/Home" className={linkClass("/page.js")}>
            <Home className="w-5 h-5" />
            Accueil
          </Link>

          <Link href="/dashboard" className={linkClass("/dashboard")}>
            <LayoutDashboard className="w-5 h-5" />
            Tableau de bord
          </Link>

          <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${isMedicamentSection ? 'bg-teal-50 text-teal-700' : 'text-slate-600'}`}>
            <FileText className="w-5 h-5" />
            Liste de médicaments
          </div>

          <Link href="/add-medication" className={linkClass("/addmedication", true)}>
            <span className={`w-1.5 h-1.5 rounded-full ${pathname === "/addmedication" ? 'bg-teal-500' : 'bg-transparent border border-slate-400'}`}></span>
            Ajouter un médicament
          </Link>

          <Link href="/medications/edit" className={linkClass("/medications/edit/2", true)}>
            <span className={`w-1.5 h-1.5 rounded-full ${pathname === "/medications/edit/2" ? 'bg-teal-500' : 'bg-transparent border border-slate-400'}`}></span>
            Modifier un médicament
          </Link>

          <Link href="/history" className={linkClass("/history")}>
            <History className="w-5 h-5" />
            Historique
          </Link>

          <Link href="/settings" className={linkClass("/settings")}>
            <Settings className="w-5 h-5" />
            Paramètres
          </Link>

          <Link href="/profile" className={linkClass("/profil")}>
            <User className="w-5 h-5" />
            Profil
          </Link>
        </nav>
      </div>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors w-full text-left"
      >
        <LogOut className="w-5 h-5" />
        Déconnexion
      </button>
    </aside >
  );
}

