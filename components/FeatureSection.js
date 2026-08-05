import Image from 'next/image';
export default function FeatureScetion() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-20 text-center space-y-12">
      <div className="space-y-4 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900">Tout ce dont vous avez besoin pour votre traitement</h2>
        <p className="text-gray-500">Une suite complète d'outils intelligents conçus pour simplifier et optimiser votre expérience médicale au quotidien.</p>
      </div>

      {/* Grille des 3 Cartes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Carte 1 */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all text-left space-y-4">
          <div className="w-full h-48 bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden relative">
            <div className="w-full h-48 bg-[#e4e4e6] rounded-2xl flex items-center justify-center overflow-hidden relative">
              <Image src="/rappelmeditime.jpg" alt="rappel" fill className="object-contain" />
            </div></div>
          <h3 className="font-bold text-lg text-gray-900">Rappels Intelligents</h3>
          <p className="text-sm text-gray-500 leading-relaxed">Des notifications personnalisables pour ne rater aucune prise, ajustées selon votre emploi du temps.</p>
        </div>
        {/* Carte 2 */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all text-left space-y-4">
          <div className="w-full h-48 bg-gray-100 rounded-2xl flex items-center justify-center">    
             <div className="w-full h-48 bg-[#e4e4e6] rounded-2xl flex items-center justify-center overflow-hidden relative">
            <Image src="/suivimeditime.jpg" alt="pill" fill className="object-contain" />
          </div> </div>
          <h3 className="font-bold text-lg text-gray-900">Suivi de Progression</h3>
          <p className="text-sm text-gray-500 leading-relaxed">Visualisez vos statistiques de prise hebdomadaires et mensuelles pour faire le point avec votre médecin.</p>
        </div>
        {/* Carte 3 */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all text-left space-y-4">
          <div className="w-full h-48 bg-gray-100 rounded-2xl flex items-center justify-center">     
            <div className="w-full h-48 bg-[#e4e4e6] rounded-2xl flex items-center justify-center overflow-hidden relative">
            <Image src="/contacturgent.jpg" alt="pill" fill className="object-contain" />
          </div></div>
          <h3 className="font-bold text-lg text-gray-900">Contacts d'urgence</h3>
          <p className="text-sm text-gray-500 leading-relaxed">Notre système permet à vos proches de garder un oeil sur votre suivi ou renouvellement de traitement. Prevenir un professionel de santé en cas de problème majeur .</p>
        </div>
      </div>
    </section>
  )
}