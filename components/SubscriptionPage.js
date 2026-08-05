"use client";

import React, { useState } from "react";
import { Search, Bell, CheckCircle2, Smartphone, Wallet } from "lucide-react";
import Sidebar from "@/components/Sidebar";

export default function SubscriptionPage({ profile }) {
    const [methodeChoisie, setMethodeChoisie] = useState(null);

    const initiales = profile
        ? `${profile.prenom?.[0] || ''}${profile.nom?.[0] || ''}`.toUpperCase()
        : 'U';

    const handlePayer = (methode) => {
        setMethodeChoisie(methode);
        alert(`Paiement par ${methode} — fonctionnalité bientôt disponible.`);
    };

    return (
        <div className="bg-slate-50 text-slate-800 flex h-screen w-full overflow-hidden font-sans">
            <Sidebar />

            <div className="flex-1 flex flex-col h-full overflow-hidden">

                <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <a href="/dashboard" className="hover:underline">Accueil</a>
                        <span>&gt;</span>
                        <span className="text-slate-800 font-medium">Abonnement</span>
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
                    <div className="max-w-3xl mx-auto space-y-8">

                        <div className="text-center space-y-2">
                            <span className="inline-block bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1 rounded-full">
                                Offre Premium
                            </span>
                            <h1 className="text-2xl font-bold text-slate-900">Abonnement Semestriel</h1>
                            <p className="text-sm text-slate-400">Profitez de MediTime pendant 6 mois</p>
                        </div>

                        {/* Carte du forfait */}
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-4">
                            <div className="text-4xl font-black text-teal-600">
                                500 <span className="text-lg font-semibold text-slate-400">FCFA</span>
                            </div>
                            <p className="text-sm text-slate-500">pour 6 mois d'utilisation complète</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-4 max-w-md mx-auto">
                                {[
                                    "Rappels de médicaments illimités",
                                    "Historique complet des traitements",
                                    "Contact d'urgence prioritaire",
                                    "Support technique dédié"
                                ].map((avantage, i) => (
                                    <div key={i} className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                        <span className="text-sm text-slate-600">{avantage}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Choix du moyen de paiement */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider text-center">
                                Choisissez votre moyen de paiement
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* Airtel Money */}
                                <button
                                    onClick={() => handlePayer("Airtel Money")}
                                    className="bg-white border-2 border-red-100 hover:border-red-400 rounded-xl p-5 flex items-center gap-4 transition-colors group"
                                >
                                    <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shrink-0">
                                        <Smartphone className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="text-left">
                                        <div className="font-bold text-slate-800">Airtel Money</div>
                                        <div className="text-xs text-slate-400">Paiement mobile instantané</div>
                                    </div>
                                </button>

                                {/* Libertis / Mobicash */}
                                <button
                                    onClick={() => handlePayer("Libertis Money")}
                                    className="bg-white border-2 border-blue-100 hover:border-blue-400 rounded-xl p-5 flex items-center gap-4 transition-colors group"
                                >
                                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                                        <Wallet className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="text-left">
                                        <div className="font-bold text-slate-800">Libertis Money</div>
                                        <div className="text-xs text-slate-400">Paiement mobile instantané</div>
                                    </div>
                                </button>
                            </div>
                        </div>

                        <p className="text-center text-xs text-slate-400">
                            Le paiement en ligne sera bientôt disponible. Pour toute question, contactez le support.
                        </p>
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