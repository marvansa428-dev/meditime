import React from 'react';
import Sidebar from "../../components/Sidebar"
import { ActivityIcon } from 'lucide-react';
import {
    Home, LayoutDashboard, Pill, PlusCircle, Edit, History,
    Settings, Users, LogOut, Search, Bell, Globe, Shield,
    Smartphone, Volume2, Info
} from 'lucide-react';

export default function ParametresPage() {
    return (
        <div className="flex min-h-screen bg-[#f8fafc] text-gray-800 font-sans">

            <Sidebar />

            {/* 2. CONTENU PRINCIPAL */}
            <main className="flex-1 flex flex-col">

                {/* Barre supérieure d'en-tête */}
                <header className="bg-white border-b border-gray-100 h-16 flex items-center justify-between px-8 shrink-0">
                    <div className="text-xs text-gray-400">
                        Accueil &gt; <span className="text-gray-600 font-medium">Paramètres</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                            <input
                                type="text"
                                placeholder="Rechercher..."
                                className="pl-9 pr-4 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-sm w-64 focus:outline-none focus:border-[#009688] transition-colors"
                            />
                        </div>
                        <button className="relative p-1 text-gray-400 hover:text-gray-600 transition-colors">
                            <div className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full"></div>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                            </svg>
                        </button>
                        <div className="flex items-center gap-2">
                            <div className="text-right">
                                <p className="text-sm font-semibold text-gray-700">Jean Dupont</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Patient</p>
                            </div>
                            <div className="w-9 h-9 bg-pink-100 rounded-full overflow-hidden flex items-center justify-center font-bold text-pink-600 text-sm select-none">
                                JD
                            </div>
                        </div>
                    </div>
                </header>

                {/* Zone des réglages */}
                <div className="p-8 space-y-8 overflow-y-auto max-w-4xl w-full flex-1">

                    {/* Titres principaux */}
                    <div>
                        <h1 className="text-xl font-bold text-gray-800">Configuration de votre compte</h1>
                        <p className="text-sm text-gray-400 mt-1">
                            Gérez vos préférences personnelles, vos alertes de santé et la sécurité de vos données médicales.
                        </p>
                    </div>

                    {/* Onglets (Tabs) */}
                    <div className="flex gap-2 border-b border-gray-100 pb-px">
                        <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-[#009688] font-bold text-xs rounded-t-lg uppercase tracking-wider border-b-2 border-[#009688]">
                            <Bell className="w-3.5 h-3.5" /> Notifications
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-gray-600 font-bold text-xs uppercase tracking-wider transition-colors">
                            <Globe className="w-3.5 h-3.5" /> Préférences
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-gray-600 font-bold text-xs uppercase tracking-wider transition-colors">
                            <Shield className="w-3.5 h-3.5" /> Sécurité
                        </button>
                    </div>

                    {/* Section : Rappels de Médication */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2 text-gray-800">
                            <Smartphone className="w-4 h-4 text-[#009688]" />
                            <h2 className="text-base font-bold">Rappels de Médication</h2>
                        </div>
                        <p className="text-xs text-gray-400 -mt-4">
                            Configurez comment vous souhaitez être alerté pour vos prises quotidiennes.
                        </p>

                        <div className="space-y-6 pt-2">
                            {/* Notifications Push */}
                            <div className="flex items-center justify-between py-2">
                                <div>
                                    <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider">notifications push</h3>
                                    <p className="text-xs text-gray-400 mt-1">Recevoir des rappels directs sur votre navigateur ou mobile.</p>
                                </div>
                                {/* Toggle Actif */}
                                <button className="w-10 h-5 bg-[#009688] rounded-full p-0.5 relative flex items-center justify-end">
                                    <span className="w-4 h-4 bg-white rounded-full shadow-sm block"></span>
                                </button>
                            </div>

                            {/* Rappels Email */}
                            <div className="flex items-center justify-between py-2 border-t border-gray-50 pt-6">
                                <div>
                                    <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider">rappels par email</h3>
                                    <p className="text-xs text-gray-400 mt-1">Recevoir un récapitulatif quotidien de votre calendrier.</p>
                                </div>
                                {/* Toggle Inactif */}
                                <button className="w-10 h-5 bg-gray-200 rounded-full p-0.5 relative flex items-center justify-start">
                                    <span className="w-4 h-4 bg-white rounded-full shadow-sm block"></span>
                                </button>
                            </div>

                            {/* Volume des alertes */}
                            <div className="space-y-3 border-t border-gray-50 pt-6">
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-2">
                                        <Volume2 className="w-4 h-4 text-gray-400" />
                                        <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider">volume des alertes sonore</h3>
                                    </div>
                                    <span className="text-xs font-bold text-[#009688]">75%</span>
                                </div>
                                {/* Slider */}
                                <div className="relative w-full h-1 bg-gray-100 rounded-full">
                                    <div className="absolute top-0 left-0 h-full w-[75%] bg-[#009688] rounded-full"></div>
                                    <div className="absolute top-1/2 left-[75%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#009688] rounded-full border border-white shadow-sm cursor-pointer"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section : Urgence et Suivi */}
                    <div className="space-y-4 pt-6 border-t border-gray-100">
                        <h2 className="text-base font-bold text-gray-800">Urgence et Suivi</h2>

                        {/* Carte Alerte Proche Aidant */}
                        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-start justify-between">
                            <div className="flex gap-4">
                                <div className="bg-teal-50 p-2 rounded-full text-[#009688] shrink-0">
                                    <Info className="w-4 h-4" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-gray-800">Alerte Proche Aidant</h4>
                                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                                        Si vous manquez une dose importante, un SMS sera automatiquement envoyé à votre contact d'urgence.
                                    </p>
                                </div>
                            </div>
                            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100 uppercase tracking-wide select-none">
                                Activé
                            </span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

