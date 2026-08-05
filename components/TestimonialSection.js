export default function TestimonialSection() {
    return(
        <section className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
  {/* Avis 1 */}
  <div className="p-6 rounded-2xl bg-white border border-gray-100 space-y-4">
    <p className="text-sm text-gray-600 italic">"Grâce à cette application, je n'oublie plus mes médicaments de cardiologie. Les rappels intelligents ont changé mon quotidien."</p>
    <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-teal-100"></div><span className="text-xs font-bold text-gray-800">Thomas D.</span></div>
  </div>
  {/* Avis 2 */}
  <div className="p-6 rounded-2xl bg-white border border-gray-100 space-y-4">
    <p className="text-sm text-gray-600 italic">"Très simple d'utilisation pour mes parents. Le système d'alerte partagé me rassure énormément."</p>
    <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-teal-100"></div><span className="text-xs font-bold text-gray-800">Marie L.</span></div>
  </div>
  {/* Avis 3 */}
  <div className="p-6 rounded-2xl bg-white border border-gray-100 space-y-4">
    <p className="text-sm text-gray-600 italic">"L'interface est claire, sans fioritures inutiles. L'analyse des contre-indications m'a déjà évité une belle erreur de dosage."</p>
    <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-teal-100"></div><span className="text-xs font-bold text-gray-800">Arthur M.</span></div>
  </div>
</section>
    )
}