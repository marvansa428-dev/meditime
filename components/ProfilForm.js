"use client";

import React, { useState } from "react";
import {
    Search, Bell, Phone, MapPin, Calendar,
    Heart, ShieldAlert, Camera, Save
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function ProfilForm({ profile }) {
    const router = useRouter();
    const supabase = createClient();

    const [nom, setNom] = useState(profile?.nom || "");
    const [prenom, setPrenom] = useState(profile?.prenom || "");
    const [telephone, setTelephone] = useState(profile?.telephone || "");
    const [adresse, setAdresse] = useState(profile?.adresse || "");
    const [dateNaissance, setDateNaissance] = useState(profile?.date_naissance || "");
    const [groupeSanguin, setGroupeSanguin] = useState(profile?.groupe_sanguin || "");
    const [poids, setPoids] = useState(profile?.poids || "");
    const [taille, setTaille] = useState(profile?.taille || "");
    const [contactNom, setContactNom] = useState(profile?.contact_urgence_nom || "");
    const [contactRelation, setContactRelation] = useState(profile?.contact_urgence_relation || "");
    const [contactTelephone, setContactTelephone] = useState(profile?.contact_urgence_telephone || "");
    const [enregistrement, setEnregistrement] = useState(false);

    const initiales = `${prenom?.[0] || ''}${nom?.[0] || ''}`.toUpperCase() || 'U';

    const handleEnregistrer = async (e) => {
        e.preventDefault();
        setEnregistrement(true);

        const { error } = await supabase
            .from("profiles")
            .update({
                nom,
                prenom,
                adresse,
                date_naissance: dateNaissance || null,
                groupe_sanguin: groupeSanguin,
                poids: poids || null,
                taille: taille || null,
                contact_urgence_nom: contactNom,
                contact_urgence_relation: contactRelation,
                contact_urgence_telephone: contactTelephone,
            })
            .eq("id", profile.id);

        setEnregistrement(false);

        if (error) {
            alert(`Erreur lors de l'enregistrement : ${error.message}`);
            return;
        }

        router.refresh();
        alert("Profil mis à jour avec succès.");
    };

    return (
        <div className="bg-slate-50 text-slate-800 flex h-screen w-full overflow-hidden font-sans">
            <Sidebar />

            <div className="flex-1 flex flex-col h-full overflow-hidden">

                <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <a href="/dashboard" className="hover:underline">Accueil</a>
                        <span>&gt;</span>
                        <span className="text-slate-800 font-medium">Profil</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative w-64">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                <Search className="w-4 h-4" />
                            </span>
                            <input type="text" placeholder="Rechercher..." className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-teal-500 transition-colors" />
                        </div>

                        <button className="relative text-slate-500 hover:text-slate-700">
                            <Bell className="w-6 h-6" />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>

                        <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
                            <div className="text-right">
                                <div className="text-sm font-semibold text-slate-800 leading-none">
                                    {prenom} {nom}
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
                    <div className="max-w-5xl mx-auto space-y-6">

                        <h1 className="text-2xl font-bold text-slate-900">Mon Profil</h1>

                        {/* BANNIÈRE */}
                        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                            <div className="h-32 bg-teal-600 w-full"></div>

                            <div className="px-6 pb-6 relative flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 -mt-16 sm:-mt-10">
                                    <div className="relative w-28 h-28 rounded-full border-4 border-white bg-teal-100 overflow-hidden shadow-md group flex items-center justify-center text-teal-800 font-bold text-3xl">
                                        {initiales}
                                        <button type="button" className="absolute inset-0 bg-black/40 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Camera className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="text-center sm:text-left pt-2">
                                        <h2 className="text-2xl font-bold text-slate-900 leading-tight">{prenom} {nom}</h2>
                                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-1">
                                            <span className="text-xs text-slate-400">
                                                {telephone}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* GRILLE : formulaire (gauche) + blocs séparés (droite) */}
                        <form onSubmit={handleEnregistrer} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

                            {/* COLONNE GAUCHE : INFOS PERSONNELLES */}
                            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 space-y-6 shadow-sm">
                                <div>
                                    <h3 className="font-bold text-lg text-slate-900">Informations Personnelles</h3>
                                    <p className="text-xs text-slate-400 mt-0.5">Mettez à jour vos informations de contact et d'état civil.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Prénom</label>
                                        <input
                                            type="text"
                                            value={prenom}
                                            onChange={(e) => setPrenom(e.target.value)}
                                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Nom</label>
                                        <input
                                            type="text"
                                            value={nom}
                                            onChange={(e) => setNom(e.target.value)}
                                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                        <Phone className="w-3.5 h-3.5" /> Téléphone
                                    </label>
                                    <div className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-500">
                                        {telephone} <span className="text-[10px] text-slate-400">(non modifiable)</span>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                        <MapPin className="w-3.5 h-3.5" /> Adresse postale
                                    </label>
                                    <input
                                        type="text"
                                        value={adresse}
                                        onChange={(e) => setAdresse(e.target.value)}
                                        placeholder="42 Rue de la Paix, 75002 Paris"
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
                                    />
                                </div>

                                <div className="space-y-1 max-w-md">
                                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                        <Calendar className="w-3.5 h-3.5" /> Date de naissance
                                    </label>
                                    <input
                                        type="date"
                                        value={dateNaissance || ""}
                                        onChange={(e) => setDateNaissance(e.target.value)}
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={enregistrement}
                                    className="w-full sm:w-auto px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium text-sm rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    <Save className="w-4 h-4" /> {enregistrement ? "Enregistrement..." : "Enregistrer les modifications"}
                                </button>
                            </div>

                            {/* COLONNE DROITE : deux blocs séparés */}
                            <div className="space-y-6">

                                {/* BLOC 1 : INDICATEURS DE SANTÉ */}
                                <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-sm">
                                    <div className="flex items-center gap-2 text-slate-900 font-bold text-sm border-b border-slate-100 pb-2">
                                        <Heart className="w-4 h-4 text-rose-500" />
                                        <h3>Indicateurs de santé</h3>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-slate-400">Groupe Sanguin</label>
                                            <select
                                                value={groupeSanguin}
                                                onChange={(e) => setGroupeSanguin(e.target.value)}
                                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                                            >
                                                <option value="">Non renseigné</option>
                                                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((gs) => (
                                                    <option key={gs} value={gs}>{gs}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-slate-400">Poids (kg)</label>
                                            <input
                                                type="number"
                                                value={poids}
                                                onChange={(e) => setPoids(e.target.value)}
                                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-slate-400">Taille (cm)</label>
                                            <input
                                                type="number"
                                                value={taille}
                                                onChange={(e) => setTaille(e.target.value)}
                                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* BLOC 2 : CONTACT D'URGENCE */}
                                <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-sm relative overflow-hidden">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>

                                    <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                                        <ShieldAlert className="w-4 h-4 text-red-500" />
                                        <h3>Contact d'urgence</h3>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-slate-400">Nom du contact</label>
                                            <input
                                                type="text"
                                                value={contactNom}
                                                onChange={(e) => setContactNom(e.target.value)}
                                                placeholder="Marie Dupont"
                                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-slate-400">Relation</label>
                                            <input
                                                type="text"
                                                value={contactRelation}
                                                onChange={(e) => setContactRelation(e.target.value)}
                                                placeholder="Épouse, fils, ami..."
                                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-slate-400">Téléphone d'urgence</label>
                                            <input
                                                type="tel"
                                                value={contactTelephone}
                                                onChange={(e) => setContactTelephone(e.target.value)}
                                                placeholder="06 87 65 43 21"
                                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                                            />
                                        </div>
                                    </div>

                                    <p className="text-[10px] text-slate-400 leading-relaxed pt-1">
                                        Information affichée sur votre tableau de bord. L'envoi automatique en cas d'oublis répétés n'est pas encore actif.
                                    </p>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                {/* FOOTER identique aux autres pages */}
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