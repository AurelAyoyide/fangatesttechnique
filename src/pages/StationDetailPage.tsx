// ici c'est la page pour voir le detail d'une station, on recupere l'id dans l'url et on affiche les infos
import { useParams, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { setMaintenance } from '../features/stations/stationsSlice';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';

function StationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const station = useAppSelector(state => state.stations.stations.find(s => s.id === id));

  if (!station) {
    return (
      <div className="p-10 flex flex-col items-center justify-center">
        <h2 className="text-xl mb-4">La station a pas ete trouver...</h2>
        <Button onClick={() => navigate('/')}>Revenir a l'accueil</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12">
      {/* Bouton retour minimaliste */}
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-8 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Retour
      </button>

      {/* Card epuré style Apple */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header avec nom de la station */}
        <div className="px-12 pt-12 pb-8 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-semibold text-gray-900 mb-2">{station.name}</h1>
              <p className="text-sm text-gray-400 font-mono">{station.id}</p>
            </div>
            <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
              station.status === 'active' 
                ? 'bg-green-50 text-green-700' 
                : 'bg-orange-50 text-orange-700'
            }`}>
              {station.status === 'active' ? 'Active' : 'En maintenance'}
            </span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 divide-x divide-gray-100">
          <div className="px-12 py-10">
            <p className="text-sm font-medium text-gray-500 mb-3">Batteries disponibles</p>
            <p className="text-6xl font-semibold text-gray-900 mb-2">{station.available_batteries}</p>
            <p className="text-sm text-gray-400">unités prêtes</p>
          </div>
          
          <div className="px-12 py-10">
            <p className="text-sm font-medium text-gray-500 mb-3">Swaps aujourd'hui</p>
            <p className="text-6xl font-semibold text-gray-900 mb-2">{station.total_swaps_today}</p>
            <p className="text-sm text-gray-400">échanges réalisés</p>
          </div>
        </div>

        {/* Actions */}
        <div className="px-12 py-8 bg-gray-50 border-t border-gray-100">
          <button 
            onClick={() => dispatch(setMaintenance(station.id))}
            disabled={station.status === 'maintenance'}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              station.status === 'active'
                ? 'bg-gray-900 text-white hover:bg-gray-800'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {station.status === 'active' ? 'Mettre en maintenance' : 'Station en maintenance'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default StationDetailPage;
