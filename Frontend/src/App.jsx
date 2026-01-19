import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home'; // Ensure 'H' is capital if filename is Home.jsx
import Collections from './pages/Collections';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
import Logout from './pages/Logout';
import ProtectedRoute from './components/ProtectedRoute';
import UserAuth from './components/UserAuth';
import UserProfile from './pages/UserProfile';
import UserAuthPage from './pages/UserAuthPage';
import './App.css';

// Routing configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/collections",
    element: <Collections />,  
  },
  {
    path: "/contact",
    element: <Contact />,  
  },
  {
    path: "/cart",
    element: <Cart />,  
  },
  {
    path: "/profile",
    element: <UserProfile />,  
  },
  {
    path: "/user/auth",
    element: <UserAuthPage />,  
  },
  {
    path: "/admin/login",
    element: <AdminLogin onLogin={() => window.location.href = '/admin'} />,  
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <Admin />
      </ProtectedRoute>
    ),  
  },
  {
    path: "/admin/logout",
    element: <Logout />,  
  },
  {
    path: "*", // 404 Page (Jab koi galat URL likhe)
    element: <div style={{textAlign: 'center', marginTop: '50px'}}><h1>404 - Page Not Found</h1></div>,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;