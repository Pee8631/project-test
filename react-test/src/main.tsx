// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';

// Import your components
import './index.css'
import App from './App.tsx'
import FaqListPage from './pages/FaqListPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
import RootLayout from './layouts/RootLayout.tsx';

// 1. Define the route configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true, // This is the default route for the parent's path ('/')
        element: <App />,
      },
      {
        path: "faq-list",
        element: <FaqListPage />,
      },
    ],
  },
  // You can also add top-level routes outside the main layout
  {
    path: '*', // Catch-all route for pages not found, if not handled by errorElement
    element: <NotFoundPage />,
  }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* 2. Provide the router to the application */}
    <RouterProvider router={router} />
  </React.StrictMode>,
);
