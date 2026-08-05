export default function Footer() {
    return(
        <footer className="w-full bg-white border-t border-gray-100 py-6 px-8">
  <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
    <div className="space-y-4">
      <div className="font-bold text-teal-600">MediTime</div>
      <p className="text-xs text-gray-400">Votre compagnon santé au quotidien.</p>
    </div>
    <div className="space-y-2">
      <h5 className="font-bold text-gray-900">Produit</h5>
      <ul className="space-y-1 text-gray-500 text-xs"><li className="hover:text-gray-900"><a href="#">Fonctions</a></li><li className="hover:text-gray-900"><a href="#">Tarifs</a></li></ul>
    </div>
    <div className="space-y-2">
      <h5 className="font-bold text-gray-900">Support</h5>
      <ul className="space-y-1 text-gray-500 text-xs"><li className="hover:text-gray-900"><a href="#">Aide</a></li><li className="hover:text-gray-900"><a href="#">Contact</a></li></ul>
    </div>
    <div className="space-y-2">
      <h5 className="font-bold text-gray-900">Légal</h5>
      <ul className="space-y-1 text-gray-500 text-xs"><li className="hover:text-gray-900"><a href="#">Confidentialité</a></li><li className="hover:text-gray-900"><a href="#">RGPD</a></li></ul>
    </div>
  </div>
</footer>
    )
}