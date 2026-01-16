// ici c'est le slice redux pour gerer les stations, on met les donner mocker dedans, plus tard si on a une api on pourra changer
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Station, StationStatus } from '../../types/station';
import { stationsData } from './stationsData';

// l'état initial avec les stations, le filtre et le tri
interface StationsState {
  stations: Station[];
  filterStatus: StationStatus | 'all';
  sortByBatteries: 'asc' | 'desc';
}

const initialState: StationsState = {
  stations: stationsData,
  filterStatus: 'all',
  sortByBatteries: 'desc',
};

export const stationsSlice = createSlice({
  name: 'stations',
  initialState,
  reducers: {
    setFilterStatus(state, action: PayloadAction<StationStatus | 'all'>) {
      state.filterStatus = action.payload;
    },
    setSortByBatteries(state, action: PayloadAction<'asc' | 'desc'>) {
      state.sortByBatteries = action.payload;
    },
    setMaintenance(state, action: PayloadAction<string>) {
      const station = state.stations.find(s => s.id === action.payload);
      if (station) {
        station.status = 'maintenance';
      }
    },
  },
});

export const { setFilterStatus, setSortByBatteries, setMaintenance } = stationsSlice.actions;
export default stationsSlice.reducer;
