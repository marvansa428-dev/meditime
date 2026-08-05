export default function SecuritySection() {
    return(
        <section className="max-w-7xl mx-auto px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
  {/* Petit résumé en grille à gauche */}
  <div className="grid grid-cols-2 gap-6">
    <div className="p-5 border border-gray-100 rounded-2xl space-y-2">
      <div className="text-2xl text-teal-600">🛡️</div>
      <h4 className="font-semibold text-gray-900 text-sm">Données Chiffrées</h4>
    </div>
    <div className="p-5 border border-gray-100 rounded-2xl space-y-2">
      <div className="text-2xl text-teal-600">🔒</div>
      <h4 className="font-semibold text-gray-900 text-sm">Respect RGPD</h4>
    </div>
    <div className="p-5 border border-gray-100 rounded-2xl space-y-2">
      <div className="text-2xl text-teal-600">🧑‍⚕️</div>
      <h4 className="font-semibold text-gray-900 text-sm">Validé Médicalement</h4>
    </div>
    <div className="p-5 border border-gray-100 rounded-2xl space-y-2">
      <div className="text-2xl text-teal-600">📊</div>
      <h4 className="font-semibold text-gray-900 text-sm">Rapports Exportables</h4>
    </div>
  </div>

  {/* Contenu textuel et Liste à puces à droite */}
  <div className="space-y-6">
    <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sécurité Avant Tout</span>
    <h2 className="text-3xl font-bold text-gray-900">La confiance au cœur de notre technologie médicale.</h2>
    <p className="text-gray-500">Nous utilisons les technologies de pointe pour assurer la sécurité et la confidentialité de vos données de santé.</p>
    
    <ul className="space-y-4 pt-2">
      <li className="flex items-start gap-3"><span className="text-teal-600 font-bold">✓</span> <span className="text-sm font-medium text-gray-700">Hébergement sur des serveurs certifiés HDS (Santé)</span></li>
      <li className="flex items-start gap-3"><span className="text-teal-600 font-bold">✓</span> <span className="text-sm font-medium text-gray-700">Chiffrement de bout en bout de vos données personnelles</span></li>
      <li className="flex items-start gap-3"><span className="text-teal-600 font-bold">✓</span> <span className="text-sm font-medium text-gray-700">Aucun partage de données avec des tiers ou assureurs</span></li>
    </ul>
  </div>
</section>
    )
}