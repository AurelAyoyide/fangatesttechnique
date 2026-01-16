// ici c'est le composant pour afficher les stations dans un tableau, on va recuperer les stations depuis redux
import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { setFilterStatus, setSortByBatteries } from './stationsSlice';
import { useNavigate } from 'react-router-dom';
import type { Station, StationStatus } from '../../types/station';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

function StationTable() {
  // on prend les stations et le filtre dans le state redux
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const stations = useAppSelector(state => state.stations.stations);
  const filterStatus = useAppSelector(state => state.stations.filterStatus);
  const sortByBatteries = useAppSelector(state => state.stations.sortByBatteries);

  // pour la recherche par nom
  const [searchTerm, setSearchTerm] = useState('');

  // on filtre les stations selon le filtre et la recherche
  let filteredStations = stations.filter((s: Station) => {
    const matchesFilter = filterStatus === 'all' || s.status === filterStatus;
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // on trie les stations selon le nombre de batteries
  filteredStations = [...filteredStations].sort((a, b) => {
    if (sortByBatteries === 'asc') {
      return a.available_batteries - b.available_batteries;
    } else {
      return b.available_batteries - a.available_batteries;
    }
  });

  return (
    <div className="space-y-6">
      {/* filtres minimaliste */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <input 
          type="text"
          placeholder="Rechercher une station..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input input-bordered w-full md:w-80 bg-gray-50 border-gray-200 focus:border-gray-400 focus:outline-none"
        />
        
        <div className="flex gap-3">
           <select
            className="select select-bordered bg-gray-50 border-gray-200 focus:border-gray-400 focus:outline-none"
            value={filterStatus}
            onChange={e => dispatch(setFilterStatus(e.target.value as StationStatus | 'all'))}
          >
            <option value="all">Tous les statuts</option>
            <option value="active">Actives</option>
            <option value="maintenance">Maintenance</option>
          </select>

          <button 
            className="btn btn-ghost text-gray-600 hover:text-gray-900"
            onClick={() => dispatch(setSortByBatteries(sortByBatteries === 'asc' ? 'desc' : 'asc'))}
          >
            {sortByBatteries === 'asc' ? '↑' : '↓'} Batteries
          </button>
        </div>
      </div>

      {/* Tableau epuré */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="table w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="text-xs font-semibold text-gray-500 uppercase tracking-wider py-4">Station</th>
              <th className="text-xs font-semibold text-gray-500 uppercase tracking-wider py-4">Statut</th>
              <th className="text-xs font-semibold text-gray-500 uppercase tracking-wider py-4">Batteries</th>
              <th className="text-xs font-semibold text-gray-500 uppercase tracking-wider py-4">Swaps</th>
              <th className="text-xs font-semibold text-gray-500 uppercase tracking-wider py-4"></th>
            </tr>
          </thead>
          <tbody>
            {filteredStations.length > 0 ? (
              filteredStations.map((station: Station) => (
                <tr key={station.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors cursor-pointer" onClick={() => navigate(`/stations/${station.id}`)}>
                  <td className="py-5">
                    <div className="font-semibold text-gray-900 text-base">{station.name}</div>
                    <div className="text-sm text-gray-400 font-mono">{station.id}</div>
                  </td>
                  <td className="py-5">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      station.status === 'active' 
                        ? 'bg-green-50 text-green-700' 
                        : 'bg-orange-50 text-orange-700'
                    }`}>
                      {station.status === 'active' ? 'Active' : 'Maintenance'}
                    </span>
                  </td>
                  <td className="py-5">
                    <span className="text-2xl font-semibold text-gray-900">{station.available_batteries}</span>
                  </td>
                  <td className="py-5">
                    <span className="text-lg text-gray-600">{station.total_swaps_today}</span>
                  </td>
                  <td className="py-5 text-right">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-16 text-gray-400">Aucune station trouvée</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StationTable;
