import { configureStore } from '@reduxjs/toolkit';
// ici on importe le reducer des stations, comme sa redux il peut gerer les stations
import stationsReducer from '../features/stations/stationsSlice';

export const store = configureStore({
  reducer: {
    stations: stationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
