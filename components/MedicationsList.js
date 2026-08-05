"use client";

import React, { useState } from "react";
import { Search, Bell, Plus, Pill, AlertTriangle, MoreHorizontal } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function MedicationsList({ medications, profile }) {
    const router = useRouter();
    const supabase = createClient();
    const [menuOuvert, setMenuOuvert] = useState(null);

    const initiales = profile
        ? `${profile.prenom?.[0] || ''}${profile.nom?.[0] || ''}`.toUpperCase()
        : 'U';

    const aujourdHui = new Date().toISOString().split('T')[0];

    const getStatut = (med) => {
        if (med.date_fin && med.date_fin < aujourdHui) return "Terminé";
        if (med.date_debut && med.date_debut > aujourdHui) return "À venir";
        return "Actif";
    };

    const handleSupprimer = async (id) => {
        const confirmation = confirm("Supprimer ce médicament définitivement ?");
        if (!confirmation) return;

        const { error } = await supabase.from("medications").delete().eq("id", id);
        if (error) {
            alert(`Erreur : ${error.message}`);
            return;
        }
        router.refresh();
    };

    const nombreActifs = medications.filter(m => getStatut(m) === "Actif").length;

    return (
        <div className="bg-slate-50 text-slate-800 flex min-h-screen lg:h-screen w-full lg:overflow-hidden font-sans">
            <Sidebar />

            <div className="flex-1 flex flex-col lg:h-full lg:overflow-hidden">

                <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3 sm:py-0 sm:h-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 shrink-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <a href="/dashboard" className="hover:underline">Accueil</a>
                        <span>&gt;</span>
                        <span className="text-slate-800 font-medium">Liste de médicaments</span>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-6 self-end sm:self-auto">
                        <button className="relative text-slate-500 hover:text-slate-700">
                            <Bell className="w-6 h-6" />
                        </button>
                        <div className="flex items-center gap-3 sm:border-l border-slate-200 sm:pl-6">
                            <div className="text-right hidden sm:block">
                                <div className="text-sm font-semibold text-slate-800 leading-none">
                                    {profile ? `${profile.prenom} ${profile.nom}` : 'Utilisateur'}
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Patient</span>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center font-bold text-teal-800 text-sm">
                                {initiales}
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex-1 lg:overflow-y-auto p-4 sm:p-8">
                    <div className="max-w-5xl mx-auto space-y-6">

                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                            <div>
                                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Vos Traitements Actuels</h1>
                                <p className="text-xs text-slate-400 mt-0.5">Gérez vos médicaments : modifiez ou supprimez.</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => router.push('/addmedication')}
                                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                            >
                                <Plus className="w-3.5 h-3.5" /> Ajouter un médicament
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center gap-3">
                                <div className="bg-teal-50 text-teal-600 p-2 rounded-lg">
                                    <Pill className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Traitements actifs</p>
                                    <p className="text-xl font-bold text-slate-800">{nombreActifs}</p>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center gap-3">
                                <div className="bg-slate-50 text-slate-500 p-2 rounded-lg">
                                    <Pill className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Total enregistrés</p>
                                    <p className="text-xl font-bold text-slate-800">{medications.length}</p>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center gap-3">
                                <div className="bg-red-50 text-red-500 p-2 rounded-lg">
                                    <AlertTriangle className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Terminés</p>
                                    <p className="text-xl font-bold text-slate-800">{medications.length - nombreActifs}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50/75 border-b border-slate-200 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                                        <th className="px-6 py-3.5">Médicament</th>
                                        <th className="px-6 py-3.5">Posologie</th>
                                        <th className="px-6 py-3.5">Horaires</th>
                                        <th className="px-6 py-3.5">Statut</th>
                                        <th className="px-6 py-3.5">Période</th>
                                        <th className="px-6 py-3.5 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {medications.map((med) => {
                                        const statut = getStatut(med);
                                        return (
                                            <tr key={med.id} className="hover:bg-slate-50/50 transition-colors text-sm">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="bg-teal-50 text-teal-600 p-2 rounded-lg shrink-0">
                                                            <Pill className="w-4 h-4" />
                                                        </div>
                                                        <div className="font-semibold text-slate-800">{med.nom_medicament}</div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-slate-600">{med.dosage}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {(med.heure_prise || []).map((heure, idx) => (
                                                            <span key={idx} className="bg-slate-100 text-slate-600 text-xs font-semibold px-2 py-0.5 rounded">
                                                                {heure}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                                                        statut === "Actif" ? "bg-emerald-50 text-emerald-700" :
                                                        statut === "À venir" ? "bg-blue-50 text-blue-700" :
                                                        "bg-slate-100 text-slate-500"
                                                    }`}>
                                                        {statut}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-slate-500 text-xs">
                                                    {med.date_debut || '?'} → {med.date_fin || 'en cours'}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="relative inline-block">
                                                        <button
                                                            onClick={() => setMenuOuvert(menuOuvert === med.id ? null : med.id)}
                                                            className="text-slate-400 hover:text-slate-600 p-1 rounded transition-colors"
                                                        >
                                                            <MoreHorizontal className="w-4 h-4" />
                                                        </button>
                                                        {menuOuvert === med.id && (
                                                            <div className="absolute right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-md z-10 w-32 overflow-hidden">
                                                                <button
                                                                    onClick={() => router.push(`/medications/edit/${med.id}`)}
                                                                    className="w-full text-left px-3 py-2 text-xs text-slate-600 hover:bg-slate-50"
                                                                >
                                                                    Modifier
                                                                </button>
                                                                <button
                                                                    onClick={() => handleSupprimer(med.id)}
                                                                    className="w-full text-left px-3 py-2 text-xs text-red-600 hover:bg-red-50"
                                                                >
                                                                    Supprimer
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}

                                    {medications.length === 0 && (
                                        <tr>
                                            <td colSpan={6} className="text-center py-8 text-slate-400">
                                                Aucun médicament enregistré pour le moment.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <footer className="px-4 sm:px-8 py-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-2 shrink-0">
                    <div>© 2026 MediTime - Votre compagnon de santé au quotidien</div>
                    <div className="flex gap-4">
                        <a href="#" className="hover:underline">Aide</a>
                        <a href="#" className="hover:underline">Confidentialité</a>
                        <a href="#" className="hover:underline">Conditions</a>
                    </div>
                </footer>
            </div>
        </div>
    );
}