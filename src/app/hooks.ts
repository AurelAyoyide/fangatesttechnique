// la c'est les hooks pour redux, comme sa on galere pas avec typescript dans les composants
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// pour dispatcher des actions redux
export const useAppDispatch = () => useDispatch<AppDispatch>();
// pour recuperer l'etat redux avec le typage
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
