// ici c'est le router pour naviguer entre les pages, on met les routes pour la liste et le detail
import { createBrowserRouter } from 'react-router-dom';
import StationsPage from '../pages/StationsPage';
import StationDetailPage from '../pages/StationDetailPage';
import { Layout } from '../components/Layout';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <StationsPage />,
      },
      {
        path: '/stations/:id',
        element: <StationDetailPage />,
      },
    ]
  }
]);
