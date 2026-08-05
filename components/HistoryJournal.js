"use client";

import React from "react";
import { Search, Bell, CheckCircle2, AlertCircle, Pill } from "lucide-react";
import Sidebar from "@/components/Sidebar";

export default function HistoryJournal({ prises, profile }) {
    const initiales = profile
        ? `${profile.prenom?.[0] || ''}${profile.nom?.[0] || ''}`.toUpperCase()
        : 'U';

    const total = prises.length;
    const pris = prises.filter(p => p.statut === 'pris').length;
    const oublies = prises.filter(p => p.statut === 'oublie').length;
    const tauxObservance = total > 0 ? Math.round((pris / total) * 100) : 0;

    return (
        <div className="bg-slate-50 text-slate-800 flex h-screen w-full overflow-hidden font-sans">
            <Sidebar />

            <div className="flex-1 flex flex-col h-full overflow-hidden">

                <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <a href="/dashboard" className="hover:underline">Accueil</a>
                        <span>&gt;</span>
                        <span className="text-slate-800 font-medium">Historique</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative w-64">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                <Search className="w-4 h-4" />
                            </span>
                            <input type="text" placeholder="Rechercher..." className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-teal-500" />
                        </div>
                        <button className="relative text-slate-500 hover:text-slate-700">
                            <Bell className="w-6 h-6" />
                        </button>
                        <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
                            <div className="text-right">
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

                <div className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-6xl mx-auto space-y-6">

                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Historique des prises</h1>
                            <p className="text-sm text-slate-400 mt-1">Consultez votre assiduité au traitement au fil du temps.</p>
                        </div>

                        <div className="grid grid-cols-3 gap-6">
                            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
                                <div className="bg-emerald-50 p-2.5 rounded-full text-emerald-600">
                                    <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Taux d'observance</p>
                                    <p className="text-3xl font-bold text-slate-800 mt-1">{tauxObservance}%</p>
                                </div>
                            </div>

                            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
                                <div className="bg-blue-50 p-2.5 rounded-full text-blue-600">
                                    <Pill className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Prises enregistrées</p>
                                    <p className="text-3xl font-bold text-slate-800 mt-1">{total}</p>
                                </div>
                            </div>

                            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
                                <div className="bg-red-50 p-2.5 rounded-full text-red-500">
                                    <AlertCircle className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Oublis</p>
                                    <p className="text-3xl font-bold text-slate-800 mt-1">{oublies}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50/50">
                                        <th className="py-3 px-6">Médicament</th>
                                        <th className="py-3 px-6">Date</th>
                                        <th className="py-3 px-6">Heure prévue</th>
                                        <th className="py-3 px-6">Heure réelle</th>
                                        <th className="py-3 px-6">Statut</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50 text-sm text-slate-600">
                                    {prises.map((p) => (
                                        <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="py-4 px-6 font-semibold text-slate-800">
                                                {p.medications?.nom_medicament}
                                                <div className="text-xs text-slate-400 font-normal">{p.medications?.dosage}</div>
                                            </td>
                                            <td className="py-4 px-6">{p.date}</td>
                                            <td className="py-4 px-6 font-mono text-slate-400">{p.heure_prevue}</td>
                                            <td className="py-4 px-6 font-mono">{p.heure_reelle || '--:--'}</td>
                                            <td className="py-4 px-6">
                                                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                                                    p.statut === 'pris' ? 'bg-emerald-50 text-emerald-700' :
                                                    p.statut === 'oublie' ? 'bg-red-50 text-red-600' :
                                                    'bg-slate-100 text-slate-500'
                                                }`}>
                                                    {p.statut === 'pris' ? 'Pris' : p.statut === 'oublie' ? 'Oublié' : 'En attente'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}

                                    {prises.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="text-center py-8 text-slate-400">
                                                Aucune prise enregistrée pour le moment. Cochez vos médicaments sur le tableau de bord pour commencer.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <footer className="px-8 py-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-2 shrink-0">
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