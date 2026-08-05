"use client";

import React, { useState } from "react";
import { Search, Bell, FileText, HelpCircle, AlertTriangle, CheckSquare } from "lucide-react";
import Sidebar from "./Sidebar"
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AddMedicationForm({ profile }) {
    const router = useRouter();
    const supabase = createClient();

    const [forme, setForme] = useState("");
    const [nomMedicament, setNomMedicament] = useState("");
    const [quantiteDose, setQuantiteDose] = useState("1");
    const [joursSelectionnes, setJoursSelectionnes] = useState([]);
    const [heuresPrises, setHeuresPrises] = useState(["08:00"]);
    const [dateDebut, setDateDebut] = useState("");
    const [dateFin, setDateFin] = useState("");
    const [indication, setIndication] = useState("");

    const initiales = profile
        ? `${profile.prenom?.[0] || ''}${profile.nom?.[0] || ''}`.toUpperCase()
        : 'U';

    const ajouterHeure = () => setHeuresPrises([...heuresPrises, "12:00"]);
    const modifierHeure = (index, valeur) => {
        const nouvellesHeures = [...heuresPrises];
        nouvellesHeures[index] = valeur;
        setHeuresPrises(nouvellesHeures);
    };
    const supprimerHeure = (index) => {
        if (heuresPrises.length > 2) {
            setHeuresPrises(heuresPrises.filter((_, i) => i !== index));
        }
    };

    const handleSaveMedication = async (e) => {
        if (e && typeof e.preventDefault === 'function') e.preventDefault();

        if (!nomMedicament || !nomMedicament.trim()) {
            alert("Veuillez entrer le nom du médicament.");
            return;
        }
        if (!forme) {
            alert("Veuillez sélectionner une forme pharmaceutique.");
            return;
        }

        let dosageFinale = "1 application / prise";
        if (forme === "sirop") {
            dosageFinale = `${quantiteDose} ml`;
        } else if (forme === "comprime") {
            dosageFinale = `${quantiteDose} comprimé(s)`;
        }

        try {
            const { data: { user } } = await supabase.auth.getUser();

            const { error } = await supabase
                .from("medications")
                .insert([
                    {
                        user_id: user.id,
                        nom_medicament: nomMedicament || "sans nom",
                        forme_pharmaceutique: forme || "non spécifié",
                        dosage: dosageFinale || "non spécifié",
                        frequence: joursSelectionnes.join(", ") || "Aucune",
                        heure_prise: heuresPrises,
                        date_debut: dateDebut || null,
                        date_fin: dateFin || null,
                        indication_complementaire: indication || "Aucune"
                    }
                ]);

            if (error) {
                alert(`Supabase a refusé : ${error.message}`);
                return;
            }

            alert("Votre traitement a été enregistré avec succès");
            router.push("/dashboard");
        } catch (err) {
            alert(`Erreur de script : ${err.message}`);
        }
    };

    const handleJourChange = (jour) => {
        setJoursSelectionnes(
            joursSelectionnes.includes(jour)
                ? joursSelectionnes.filter((j) => j !== jour)
                : [...joursSelectionnes, jour]
        );
    };

    const formesPharmaceutiques = [
        { id: "comprime", label: "comprimé" },
        { id: "sirop", label: "sirop" },
        { id: "pommade", label: "pommade" },
        { id: "injection", label: "injection" },
    ];

    return (
        <div className="bg-slate-50 text-slate-800 flex min-h-screen lg:h-screen w-full lg:overflow-hidden font-sans">
            <Sidebar />

            <div className="flex-1 flex flex-col lg:h-full lg:overflow-hidden">

                <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3 sm:py-0 sm:h-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 shrink-0">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                        <a href="/dashboard" className="hover:underline">Accueil</a>
                        <span>&gt;</span>
                        <span className="text-slate-800 font-medium">Ajouter un médicament</span>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-6 self-end sm:self-auto">
                        <div className="relative w-40 sm:w-64 hidden md:block">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                <Search className="w-4 h-4" />
                            </span>
                            <input
                                type="text"
                                placeholder="Rechercher..."
                                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-teal-500 transition-colors"
                            />
                        </div>

                        <button className="relative text-slate-400 hover:text-slate-600">
                            <Bell className="w-6 h-6" />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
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

                        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Ajouter un médicament</h1>

                        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
                            <div className="space-y-2 max-w-xl">
                                <span className="inline-block bg-teal-50 text-teal-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">Nouveau Traitement</span>
                                <h2 className="text-lg sm:text-xl font-bold text-slate-900">Gérez votre santé avec précision</h2>
                                <p className="text-sm text-slate-500 leading-relaxed">Remplissez les détails ci-dessous pour configurer votre nouveau rappel de médicament.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

                            <form className="lg:col-span-2 space-y-6" onSubmit={handleSaveMedication}>

                                <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 space-y-5 shadow-sm">
                                    <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                                        <FileText className="w-5 h-5 text-teal-600" />
                                        <h3 className="font-bold text-base text-slate-900">Informations Générales</h3>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold mb-2 text-slate-700">Nom du médicament</label>
                                        <input
                                            type="text"
                                            value={nomMedicament}
                                            onChange={(e) => setNomMedicament(e.target.value)}
                                            placeholder="ex: Amoxiciline..."
                                            className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">Forme Pharmaceutique</label>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                                            {formesPharmaceutiques.map((item) => {
                                                const isSelected = forme === item.id;
                                                return (
                                                    <button
                                                        key={item.id}
                                                        type="button"
                                                        onClick={() => setForme(item.id)}
                                                        className={`flex flex-col items-center justify-center p-3 sm:p-4 border rounded-xl font-medium duration-200 active:scale-95 transform cursor-pointer ${
                                                            isSelected
                                                                ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                                                                : "border-slate-200 bg-white text-slate-500 hover:border-teal-300 hover:text-teal-700"
                                                        }`}
                                                    >
                                                        <span className="text-xs sm:text-sm font-medium">{item.label}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {(forme === "comprime" || forme === "sirop") && (
                                        <div>
                                            <label className="block text-sm font-semibold mb-2 text-slate-700">Dosage</label>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="number"
                                                    value={quantiteDose}
                                                    onChange={(e) => setQuantiteDose(e.target.value)}
                                                    min="1"
                                                    className="w-20 sm:w-24 p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                                                />
                                                <span className="text-sm text-slate-600 font-medium">{forme === "sirop" ? "ml" : "comprimé(s)/gélule(s)"}</span>
                                            </div>
                                        </div>
                                    )}

                                    <div>
                                        <label className="block text-sm font-semibold mb-2 text-slate-700">Fréquence</label>
                                        <div className="flex flex-wrap gap-2">
                                            {["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"].map((jour) => {
                                                const isDaySelected = joursSelectionnes.includes(jour);
                                                return (
                                                    <button
                                                        key={jour}
                                                        type="button"
                                                        onClick={() => handleJourChange(jour)}
                                                        className={`px-3 sm:px-4 py-2 border rounded-full text-xs sm:text-sm font-medium transition ${
                                                            isDaySelected
                                                                ? "bg-teal-600 text-white border-teal-600"
                                                                : "bg-white text-slate-600 border-slate-200 hover:border-teal-300"
                                                        }`}
                                                    >
                                                        {jour}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold mb-2 text-slate-700">Heure(s) de prise</label>
                                        <div className="space-y-2">
                                            {heuresPrises.map((heure, index) => (
                                                <div key={index} className="flex items-center gap-2">
                                                    <input
                                                        type="time"
                                                        value={heure}
                                                        onChange={(e) => modifierHeure(index, e.target.value)}
                                                        className="p-3 border border-slate-200 rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                                                    />
                                                    {heuresPrises.length > 2 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => supprimerHeure(index)}
                                                            className="text-red-500 hover:text-red-700 px-2 sm:px-3 text-xs sm:text-sm font-semibold shrink-0"
                                                        >
                                                            supprimer
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={ajouterHeure}
                                            className="mt-3 text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
                                        >
                                            + Ajouter une autre heure de prise
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold mb-2 text-slate-700">Date de début</label>
                                            <input type="date" value={dateDebut} onChange={(e) => setDateDebut(e.target.value)} className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold mb-2 text-slate-700">Date de fin</label>
                                            <input type="date" value={dateFin} onChange={(e) => setDateFin(e.target.value)} className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold mb-2 text-slate-700">Indication complémentaire</label>
                                        <input
                                            type="text"
                                            value={indication}
                                            onChange={(e) => setIndication(e.target.value)}
                                            placeholder="Ex: A prendre avec un grand verre d'eau..."
                                            className="w-full p-3 border border-slate-200 rounded-xl text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                                        />
                                    </div>
                                </div>
                            </form>

                            <div className="space-y-6">
                                <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 space-y-5 shadow-sm">
                                    <h3 className="font-bold text-lg text-slate-900">Résumé</h3>

                                    <div className="space-y-3">
                                        <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                                            <div className="text-teal-600 bg-teal-50 p-1.5 rounded">
                                                <Bell className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-slate-400 tracking-wider uppercase">Notifications</div>
                                                <div className="text-sm font-medium text-slate-700 mt-0.5">{heuresPrises.length} rappel(s) configuré(s)</div>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                                            <div className="text-teal-600 bg-teal-50 p-1.5 rounded">
                                                <CheckSquare className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-slate-400 tracking-wider uppercase">Stock</div>
                                                <div className="text-sm font-medium text-slate-700 mt-0.5">Alerte de stock faible activée</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2 pt-2">
                                        <button
                                            type="button"
                                            onClick={handleSaveMedication}
                                            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm py-2.5 rounded-lg shadow-sm transition-colors"
                                        >
                                            Enregistrer le traitement
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => router.push('/dashboard')}
                                            className="w-full border border-slate-200 hover:bg-slate-50 text-slate-500 font-semibold text-sm py-2.5 rounded-lg transition-all"
                                        >
                                            ✕ Annuler
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 space-y-4 shadow-sm">
                                    <div className="flex items-start gap-2.5">
                                        <HelpCircle className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-bold text-sm text-slate-900">Conseils d'observance</h4>
                                            <ul className="text-xs text-slate-500 space-y-2 mt-2 list-disc pl-4 leading-relaxed">
                                                <li>Prenez vos médicaments à l'heure fixée pour une meilleure efficacité.</li>
                                                <li>Consultez toujours votre médecin avant de modifier votre posologie.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-red-50/50 rounded-xl border border-red-100 p-4">
                                    <div className="flex gap-2.5">
                                        <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                        <div className="space-y-1">
                                            <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider">Attention</span>
                                            <p className="text-xs text-red-700/80 leading-relaxed">Si vous ressentez des effets secondaires inhabituels, contactez immédiatement un parent, votre médecin ou les services d'urgence.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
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