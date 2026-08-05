"use client";
import React, { useState } from 'react';
import Sidebar from "./Sidebar";
import { createClient } from '@/lib/supabase/client';

export default function Dashboard({ medications, profile }) {
  const initialTasks = medications
    .flatMap((med) =>
      (med.heure_prise || []).map((heure, index) => ({
        id: `${med.id}-${index}`,
        medicationId: med.id,
        time: heure,
        name: med.nom_medicament,
        dose: med.dosage,
        checked: false,
      }))
    )
    .sort((a, b) => a.time.localeCompare(b.time));

  const [tasks, setTasks] = useState(initialTasks);


  const supabase = createClient();

  const toggleTask = async (task) => {
    const nouveauStatut = task.checked ? 'en_attente' : 'pris';
    const aujourdHui = new Date().toISOString().split('T')[0];

    setTasks(tasks.map(t => t.id === task.id ? { ...t, checked: !t.checked } : t));

    const { data: { user } } = await supabase.auth.getUser();

    await supabase
      .from('prises')
      .upsert({
        medication_id: task.medicationId,
        user_id: user.id,
        date: aujourdHui,
        heure_prevue: task.time,
        heure_reelle: nouveauStatut === 'pris' ? new Date().toTimeString().slice(0, 5) : null,
        statut: nouveauStatut,
      }, { onConflict: 'medication_id,date,heure_prevue' });
  };

  const estEnRetard = (task) => {
    if (task.checked) return false;
    const maintenant = new Date().toTimeString().slice(0, 5); // "HH:MM"
    return task.time < maintenant;
  };

  const completed = tasks.filter(t => t.checked).length;
  const percentage = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

  const initiales = profile
    ? `${profile.prenom?.[0] || ''}${profile.nom?.[0] || ''}`.toUpperCase()
    : 'U';

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div>
            <span className="text-xs text-slate-400 block">MediTime &gt; Dashboard</span>
            <h1 className="text-xl font-bold text-slate-800">Tableau de bord</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold">
              {profile ? `${profile.prenom} ${profile.nom}` : 'Utilisateur'}
            </span>
            <div className="w-10 h-10 bg-teal-100 text-teal-800 rounded-full flex items-center justify-center font-bold">
              {initiales}
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 space-y-6 overflow-y-auto">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-red-50 border border-red-200 rounded-xl p-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-red-800">Urgence Médicale</h3>
                <p className="text-sm text-red-600">
                  {profile?.contact_urgence_nom
                    ? `Prévenez ${profile.contact_urgence_nom}.`
                    : "Aucun contact d'urgence renseigné."}
                </p>
              </div>
              {profile?.contact_urgence_telephone && (
                <a href={`tel:${profile.contact_urgence_telephone}`}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold text-sm"
                >
                  📞 Appeler {profile.contact_urgence_nom?.split(' ')[0]}
                </a>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <span className="text-xs font-bold text-slate-400 uppercase">Observance</span>
              <p className="text-2xl font-black text-slate-800 my-1">{percentage}%</p>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-teal-500 transition-all duration-300" style={{ width: `${percentage}%` }}></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-slate-800 border-b pb-2">📅 Planning d'aujourd'hui</h2>

                <div className="space-y-3">
                  {tasks.map(task => {
                    const enRetard = estEnRetard(task);
                    return (
                      <div
                        key={task.id}
                        onClick={() => toggleTask(task)}
                        className={`flex items-center justify-between border p-4 rounded-xl cursor-pointer transition-all ${
                          task.checked
                            ? 'bg-emerald-50/40 border-emerald-100'
                            : enRetard
                              ? 'bg-red-50 border-red-200'
                              : 'bg-slate-50 border-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span className={`text-sm font-bold ${enRetard && !task.checked ? 'text-red-600' : 'text-teal-600'}`}>
                            {task.time}
                          </span>
                          <div>
                            <h4 className={`font-bold ${task.checked ? 'text-slate-400 line-through' : enRetard ? 'text-red-700' : 'text-slate-800'}`}>
                              {task.name}
                            </h4>
                            <p className="text-xs text-slate-400">{task.dose}</p>
                            {enRetard && !task.checked && (
                              <p className="text-[10px] font-semibold text-red-500 mt-0.5">⚠ Prise en retard</p>
                            )}
                          </div>
                        </div>
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${
                          task.checked
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : enRetard
                              ? 'border-red-300 bg-white'
                              : 'border-slate-300 bg-white'
                        }`}>
                          {task.checked && "✓"}
                        </div>
                      </div>
                    );
                  })}

                  {tasks.length === 0 && (
                    <p className="text-slate-400 text-center py-6">Aucun médicament enregistré pour le moment.</p>
                  )}
                </div>
              </div>

              <div className="bg-teal-50/50 border border-dashed border-teal-200 rounded-2xl p-6 text-center flex flex-col items-center justify-center space-y-2">
                <h4 className="font-bold text-teal-900">Un nouveau traitement ?</h4>
                <p className="text-xs text-teal-700 max-w-xs">Ajoutez vos nouveaux médicaments pour ne pas les oublier.</p>
                <a href="/addmedication" className="bg-teal-700 text-white font-semibold px-4 py-2 rounded-xl text-xs mt-2">+ Ajouter un traitement</a>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h2 className="text-md font-bold text-slate-800 border-b pb-2">📦 Mes Traitements</h2>
                <div className="pt-2 text-sm text-slate-600 space-y-2">
                  {medications.map(med => (
                    <p key={med.id}>💊 {med.nom_medicament} : <span className="font-bold text-emerald-600">{med.dosage}</span></p>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h2 className="text-md font-bold text-slate-800 border-b pb-2">📢 Rappels de santé</h2>
                <div className="pt-2 text-xs space-y-2">
                  <div className="bg-blue-50 p-2 rounded-lg text-blue-800">🗓️ Demain : Rendez-vous Cardiologue</div>
                </div>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}