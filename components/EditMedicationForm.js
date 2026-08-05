"use client";

import React, { useState } from "react";
import { Search, Bell, FileText, Clock, Calendar, ChevronLeft, Trash2, Save, Info } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function EditMedicationForm({ medication, profile }) {
    const router = useRouter();
    const supabase = createClient();

    const [nomMedicament, setNomMedicament] = useState(medication.nom_medicament || "");
    const [forme, setForme] = useState(medication.forme_pharmaceutique || "comprime");
    const [dosage, setDosage] = useState(medication.dosage || "");
    const [dateDebut, setDateDebut] = useState(medication.date_debut || "");
    const [dateFin, setDateFin] = useState(medication.date_fin || "");
    const [indication, setIndication] = useState(medication.indication_complementaire || "");
    const [heuresPrises, setHeuresPrises] = useState(medication.heure_prise || ["08:00"]);
    const [enregistrement, setEnregistrement] = useState(false);
    const [suppression, setSuppression] = useState(false);

    const initiales = profile
        ? `${profile.prenom?.[0] || ''}${profile.nom?.[0] || ''}`.toUpperCase()
        : 'U';

    const ajouterHeure = () => setHeuresPrises([...heuresPrises, "12:00"]);
    const modifierHeure = (index, valeur) => {
        const nouvelles = [...heuresPrises];
        nouvelles[index] = valeur;
        setHeuresPrises(nouvelles);
    };
    const supprimerHeure = (index) => {
        if (heuresPrises.length > 1) {
            setHeuresPrises(heuresPrises.filter((_, i) => i !== index));
        }
    };

    const handleEnregistrer = async (e) => {
        e.preventDefault();
        setEnregistrement(true);

        const { error } = await supabase
            .from("medications")
            .update({
                nom_medicament: nomMedicament,
                forme_pharmaceutique: forme,
                dosage: dosage,
                heure_prise: heuresPrises,
                date_debut: dateDebut || null,
                date_fin: dateFin || null,
                indication_complementaire: indication,
            })
            .eq("id", medication.id);

        setEnregistrement(false);

        if (error) {
            alert(`Erreur lors de la mise à jour : ${error.message}`);
            return;
        }

        router.push("/dashboard");
        router.refresh();
    };

    const handleSupprimer = async () => {
        const confirmation = confirm("Voulez-vous vraiment supprimer ce médicament ? Cette action est irréversible.");
        if (!confirmation) return;

        setSuppression(true);
        const { error } = await supabase
            .from("medications")
            .delete()
            .eq("id", medication.id);

        setSuppression(false);

        if (error) {
            alert(`Erreur lors de la suppression : ${error.message}`);
            return;
        }

        router.push("/dashboard");
        router.refresh();
    };

    return (
        <div className="bg-slate-50 text-slate-800 flex h-screen w-full overflow-hidden font-sans">
            <Sidebar />

            <div className="flex-1 flex flex-col h-full overflow-hidden">

                <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <a href="/dashboard" className="hover:underline">Accueil</a>
                        <span>&gt;</span>
                        <a href="/dashboard" className="hover:underline">Liste de médicaments</a>
                        <span>&gt;</span>
                        <span className="text-slate-800 font-medium">Modifier</span>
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
                    <div className="max-w-5xl mx-auto space-y-6">

                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                            <div>
                                <button onClick={() => router.push('/dashboard')} className="text-xs text-slate-500 hover:text-slate-700 flex items-center gap-1 mb-1">
                                    <ChevronLeft className="w-3.5 h-3.5" /> Retour à la liste
                                </button>
                                <h1 className="text-2xl font-bold text-slate-900">Modifier un médicament</h1>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={handleSupprimer}
                                    disabled={suppression}
                                    className="px-4 py-2 border border-red-200 text-red-600 bg-white hover:bg-red-50 font-medium text-sm rounded-lg shadow-sm transition-colors flex items-center gap-1.5 disabled:opacity-50"
                                >
                                    <Trash2 className="w-4 h-4" /> {suppression ? "Suppression..." : "Supprimer"}
                                </button>
                                <button
                                    type="submit"
                                    form="form-modification"
                                    disabled={enregistrement}
                                    className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium text-sm rounded-lg shadow-sm transition-colors flex items-center gap-1.5 disabled:opacity-50"
                                >
                                    <Save className="w-4 h-4" /> {enregistrement ? "Enregistrement..." : "Enregistrer"}
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

                            <form id="form-modification" className="lg:col-span-2 space-y-6" onSubmit={handleEnregistrer}>

                                <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-sm">
                                    <div className="space-y-0.5">
                                        <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                                            <FileText className="w-5 h-5 text-teal-600" />
                                            <h3>Informations Générales</h3>
                                        </div>
                                        <p className="text-xs text-slate-400">Détails de base sur le médicament et la posologie.</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold text-slate-500">Nom du médicament</label>
                                            <input
                                                type="text"
                                                value={nomMedicament}
                                                onChange={(e) => setNomMedicament(e.target.value)}
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-slate-50/50"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold text-slate-500">Forme galénique</label>
                                            <select
                                                value={forme}
                                                onChange={(e) => setForme(e.target.value)}
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50/50"
                                            >
                                                <option value="comprime">Comprimé</option>
                                                <option value="sirop">Sirop</option>
                                                <option value="pommade">Pommade</option>
                                                <option value="injection">Injection</option>
                                            </select>
                                        </div>
                                        <div className="space-y-1.5 md:col-span-2">
                                            <label className="text-xs font-semibold text-slate-500">Dosage par prise</label>
                                            <input
                                                type="text"
                                                value={dosage}
                                                onChange={(e) => setDosage(e.target.value)}
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50/50"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-500">Indication complémentaire</label>
                                        <textarea
                                            rows={3}
                                            value={indication}
                                            onChange={(e) => setIndication(e.target.value)}
                                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50/50 resize-none"
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-sm">
                                    <div className="space-y-0.5">
                                        <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                                            <Calendar className="w-5 h-5 text-teal-600" />
                                            <h3>Planification</h3>
                                        </div>
                                        <p className="text-xs text-slate-400">Définissez quand et pendant combien de temps prendre le traitement.</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold text-slate-500">Date de début</label>
                                            <input
                                                type="date"
                                                value={dateDebut || ""}
                                                onChange={(e) => setDateDebut(e.target.value)}
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50/50"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold text-slate-500">Date de fin</label>
                                            <input
                                                type="date"
                                                value={dateFin || ""}
                                                onChange={(e) => setDateFin(e.target.value)}
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50/50"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-3 pt-2">
                                        <div className="flex justify-between items-center">
                                            <label className="text-xs font-semibold text-slate-500">Heures de prise</label>
                                            <button type="button" onClick={ajouterHeure} className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1">
                                                Ajouter une heure
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                            {heuresPrises.map((heure, index) => (
                                                <div key={index} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700 w-full">
                                                        <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                                                        <input
                                                            type="time"
                                                            value={heure}
                                                            onChange={(e) => modifierHeure(index, e.target.value)}
                                                            className="bg-transparent focus:outline-none w-full"
                                                        />
                                                    </div>
                                                    {heuresPrises.length > 1 && (
                                                        <button type="button" onClick={() => supprimerHeure(index)} className="text-slate-300 hover:text-red-500 transition-colors shrink-0">
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </form>

                            <div className="space-y-6">
                                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                                    <div className="flex gap-3">
                                        <Info className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                                        <div className="space-y-1">
                                            <h4 className="font-bold text-sm text-slate-900">Besoin d'aide ?</h4>
                                            <p className="text-xs text-slate-500 leading-relaxed">
                                                Consultez la notice médicale ou contactez votre médecin traitant si vous avez des doutes sur la posologie.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-400 gap-2">
                            <span>ID Traitement : {medication.id}</span>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}