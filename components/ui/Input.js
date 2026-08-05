"use client";

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function Input({ label, icon, type = 'text', rightElement, ...props }) {
  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);
  const estMotDePasse = type === 'password';
  const typeReel = estMotDePasse && afficherMotDePasse ? 'text' : type;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <div className="flex justify-between items-center">
          <label className="text-xs font-bold text-gray-700 tracking-wide uppercase">{label}</label>
          {rightElement} {/* Pour afficher "Oublié ?" à droite du label Mot de passe */}
        </div>
      )}
      <div className="relative flex items-center">
        {icon && (
          <span className="absolute left-4 text-gray-400 text-lg pointer-events-none">
            {icon}
          </span>
        )}
        <input
          type={typeReel}
          className={`w-full ${icon ? 'pl-11' : 'pl-4'} pr-11 py-3 rounded-xl border border-gray-200 focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-sm bg-white text-gray-800`}
          {...props}
        />
        {estMotDePasse && (
          <button
            type="button"
            onClick={() => setAfficherMotDePasse(!afficherMotDePasse)}
            className="absolute right-3 text-gray-400 hover:text-gray-600 transition-colors"
            tabIndex={-1}
          >
            {afficherMotDePasse ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
    </div>
  );
}