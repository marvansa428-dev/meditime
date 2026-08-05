'use client';

import React, { useState } from 'react';
import { ActivityIcon } from 'lucide-react';
import Input from '@/components/ui/Input';
import { createClient } from '@/lib/supabase/client';
import { telephoneVersEmailTechnique } from '@/lib/supabase/authHelpers';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState('connexion');
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [telephone, setTelephone] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  const router = useRouter();
  const supabase = createClient();

  const handleInscription = async (e) => {
    e.preventDefault();
    setErreur('');

    if (!nom || !prenom || !telephone || !motDePasse) {
      setErreur('Veuillez remplir tous les champs.');
      return;
    }

    setChargement(true);
    const emailTechnique = telephoneVersEmailTechnique(telephone);

    const { data, error } = await supabase.auth.signUp({
      email: emailTechnique,
      password: motDePasse,
    });

    if (error) {
      setErreur(
        error.message.includes('already registered')
          ? 'Ce numéro de téléphone est déjà associé à un compte.'
          : `Erreur : ${error.message}`
      );
      setChargement(false);
      return;
    }

    // Création du profil lié à ce compte
    const { error: erreurProfil } = await supabase.from('profiles').insert({
      id: data.user.id,
      nom,
      prenom,
      telephone,
    });

    if (erreurProfil) {
      setErreur(`Erreur lors de la création du profil : ${erreurProfil.message}`);
      setChargement(false);
      return;
    }

    router.push('/dashboard');
    router.refresh();
  };

  const handleConnexion = async (e) => {
    e.preventDefault();
    setErreur('');
    setChargement(true);

    const emailTechnique = telephoneVersEmailTechnique(telephone);

    const { error } = await supabase.auth.signInWithPassword({
      email: emailTechnique,
      password: motDePasse,
    });

    if (error) {
      setErreur('Numéro de téléphone ou mot de passe incorrect.');
      setChargement(false);
      return;
    }

    router.push('/dashboard');
    router.refresh();
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 bg-gray-50/50">

      <div className="lg:col-span-5 bg-gradient-to-br from-teal-50 via-white to-blue-50/40 p-8 md:p-12 flex flex-col justify-between border-r border-gray-100">
        <div className="flex items-center gap-3 px-2 py-4 mb-6">
          <div className="bg-[#009688] p-1.5 rounded-lg text-white">
            <ActivityIcon className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl text-teal-900">MediTime</span>
        </div>

        <div className="space-y-8 my-auto max-w-md">
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
            Votre santé, <br />
            <span className="text-teal-600">en toute sérénité.</span>
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            Gérez vos traitements quotidiens avec précision. MediTime vous accompagne pour une surveillance optimale et une tranquillité d'esprit totale.
          </p>
          <ul className="space-y-4 text-sm text-gray-700 font-medium">
            <li className="flex items-center gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-teal-100 text-teal-700 text-xs">✓</span>
              Suivi rigoureux de vos prises médicamenteuses.
            </li>
            <li className="flex items-center gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-teal-100 text-teal-700 text-xs">✓</span>
              Rappels intelligents et personnalisés.
            </li>
            <li className="flex items-center gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-teal-100 text-teal-700 text-xs">✓</span>
              Historique complet pour vos rendez-vous médicaux.
            </li>
          </ul>
        </div>

        <div className="bg-blue-600/10 rounded-2xl p-6 flex justify-center items-center relative overflow-hidden aspect-video border border-blue-100/20">
          <div className="text-center text-xs text-blue-400 font-mono">
            <img src="/inscriptionmeditime.jpg" alt="rappel" className="object-contain" />
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 flex items-center justify-center p-8 md:p-16 bg-white">
        <div className="w-full max-w-md space-y-8">

          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-gray-900">Bienvenue sur MediTime</h2>
            <p className="text-sm text-gray-400">Connectez-vous à votre espace santé sécurisé.</p>
          </div>

          <div className="grid grid-cols-2 p-1.5 bg-gray-100 rounded-xl">
            <button
              type="button"
              onClick={() => { setActiveTab('connexion'); setErreur(''); }}
              className={`py-2 text-xs font-bold tracking-wide uppercase rounded-lg transition-all ${activeTab === 'connexion' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              Connexion
            </button>
            <button
              type="button"
              onClick={() => { setActiveTab('inscription'); setErreur(''); }}
              className={`py-2 text-xs font-bold tracking-wide uppercase rounded-lg transition-all ${activeTab === 'inscription' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              Inscription
            </button>
          </div>

          {erreur && (
            <div className="bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl p-3">
              {erreur}
            </div>
          )}

          {activeTab === 'inscription' ? (
            <form className="space-y-5" onSubmit={handleInscription}>
              <Input label="Nom" icon="👤" type="text" placeholder="Entrez votre Nom" value={nom} onChange={(e) => setNom(e.target.value)} required />
              <Input label="Prénom" icon="👤" type="text" placeholder="Entrez votre prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} required />
              <Input label="Numéro de téléphone" icon="📱" type="tel" placeholder="+241 XX XX XX XX" value={telephone} onChange={(e) => setTelephone(e.target.value)} required />
              <Input label="Mot de passe" icon="🔒" type="password" placeholder="••••••••" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} required />

              <button
                type="submit"
                disabled={chargement}
                className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-xl text-sm transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {chargement ? 'Création en cours...' : "S'inscrire"} <span>→</span>
              </button>
            </form>
          ) : (
            <form className="space-y-5" onSubmit={handleConnexion}>
              <Input label="Numéro de téléphone" icon="📱" type="tel" placeholder="+241 XX XX XX XX" value={telephone} onChange={(e) => setTelephone(e.target.value)} required />
              <Input
                label="Mot de passe"
                icon="🔒"
                type="password"
                placeholder="••••••••"
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                required
                rightElement={<a href="#" className="text-xs font-semibold text-teal-600 hover:underline normal-case tracking-normal">Oublié ?</a>}
              />

              <button
                type="submit"
                disabled={chargement}
                className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-xl text-sm transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {chargement ? 'Connexion...' : 'Se connecter'} <span>→</span>
              </button>
            </form>
          )}

          <p className="text-center text-xs text-gray-400">
            Besoin d'aide ? <a href="#" className="font-semibold text-teal-600 hover:underline">Contactez notre support</a>
          </p>

        </div>
      </div>

    </div>
  );
}
