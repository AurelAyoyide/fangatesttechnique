// la on va dire c'est quoi une station, comme sa typescript il va verifier si on fait pas des erreur

export type StationStatus = 'active' | 'maintenance';

export interface Station {
  id: string; // l'identifiant unique de la station
  name: string; // le nom de la station
  status: StationStatus; // si la station elle marche ou elle est en maintenance
  available_batteries: number; // combien de batteries dispo
  total_swaps_today: number; // combien de swaps aujourd'hui
}
