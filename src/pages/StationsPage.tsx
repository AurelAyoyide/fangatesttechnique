// la c'est la page pour voir toute les stations, on va mettre le tableau ici et les filtres
import { useState, useEffect } from 'react';
import { useAppSelector } from '../app/hooks';
import StationTable from '../features/stations/StationTable';
import { SkeletonLoader } from '../components/SkeletonLoader';

function StationsPage() {
  const [loading, setLoading] = useState(true);
  const stations = useAppSelector(state => state.stations.stations);

  // on simule un chargement de 1 seconde pour montrer le skeleton
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const totalStations = stations.length;
  const activeStations = stations.filter(s => s.status === 'active').length;
  const maintenanceStations = stations.filter(s => s.status === 'maintenance').length;

  return (
    <div className="space-y-12">
      
      {/* Header epuré style Apple */}
      <div className="pt-8 pb-4">
        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-gray-900 mb-3">Stations</h1>
        <p className="text-xl text-gray-500">Gérez vos stations en temps réel</p>
      </div>

      {/* Stats minimalistes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <p className="text-sm font-medium text-gray-500 mb-2">Total</p>
          <p className="text-5xl font-semibold text-gray-900 mb-1">{totalStations}</p>
          <p className="text-sm text-gray-400">stations enregistrées</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <p className="text-sm font-medium text-gray-500 mb-2">Actives</p>
          <p className="text-5xl font-semibold text-green-600 mb-1">{activeStations}</p>
          <p className="text-sm text-gray-400">en fonctionnement</p>
        </div>
        
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <p className="text-sm font-medium text-gray-500 mb-2">Maintenance</p>
          <p className="text-5xl font-semibold text-orange-500 mb-1">{maintenanceStations}</p>
          <p className="text-sm text-gray-400">nécessite attention</p>
        </div>
      </div>

      {loading ? (
         <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
           <SkeletonLoader />
         </div>
      ) : (
        <StationTable />
      )}
    </div>
  );
}

export default StationsPage;
