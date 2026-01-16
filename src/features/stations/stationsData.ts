// ça cest juste les donner des stations pour le test, c'est pas relier a une vrai api, c'est juste pour faire les test et voir si sa marche bien

// ici on dit que Station c'est le type des donner qui sont mocker, comme sa typescript il verifie si on fait pas des betises dans les donner
import type { Station } from '../../types/station';

export const stationsData: Station[] = [
  {
    id: "ST-001",
    name: "Station Plateau",
    status: "active",
    available_batteries: 12,
    total_swaps_today: 34
  },
  {
    id: "ST-002",
    name: "Station Cocody",
    status: "maintenance",
    available_batteries: 0,
    total_swaps_today: 0
  },
  {
    id: "ST-003",
    name: "Station Yopougon",
    status: "active",
    available_batteries: 5,
    total_swaps_today: 21
  }
];
