import React from 'react';
import { UserProvider } from './context/UserContext';
import HomePage from './pages/Home/HomePage';
import NotFoundPage from './pages/NotFound/NotFoundPage';
import ErrorPage from './pages/Error/ErrorPage';
import { ROUTES } from './config/routes';
import { styles } from './styles/index';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    // נתיב הבית ושמירת משתמש נבחר (ישתמשו באותו רכיב עמוד)
    path: ROUTES.HOME,
    element: (
      // עוטפים את דף הבית ב-UserProvider כדי שיהיו לו נתונים וגישה לניווט
      <UserProvider>
        <HomePage />
      </UserProvider>
    ),
  },
  {
    // נתיב ספציפי למשתמש נבחר
    path: ROUTES.USER_TODOS,
    element: (
      <UserProvider>
        <HomePage />
      </UserProvider>
    ),
  },
  {
    // נתיב לדף שגיאה גלובלית
    path: ROUTES.ERROR,
    element: <ErrorPage />,
  },
  {
    // נתיב Catch-all לכל מה שלא נמצא
    path: ROUTES.NOT_FOUND,
    element: <NotFoundPage />,
  },
]);

const App: React.FC = () => {
  return (
    <div style={styles.appContainer as React.CSSProperties}>
      <h1 style={styles.title}>משימת פיתוח פרונטאנד</h1>

      <RouterProvider router={router} />
    </div>
  );
};


export default App;
