import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from './layout/MainLayout';
import { HomePage } from './pages/HomePage';
import { HackathonsPage } from './pages/HackathonsPage';
import { HackathonDetailPage } from './pages/HackathonDetailPage';
import { CampPage } from './pages/CampPage';
import { RankingsPage } from './pages/RankingsPage';
import { NotFoundPage } from './pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'hackathons', element: <HackathonsPage /> },
      { path: 'hackathons/:slug', element: <HackathonDetailPage /> },
      { path: 'camp', element: <CampPage /> },
      { path: 'rankings', element: <RankingsPage /> },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}
