import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { RouterProvider, createBrowserRouter, Navigate } from 'react-router';
import Home from './Home.tsx';
import Gallery from './Gallery.tsx'
import Story from './Story.tsx';
import Contact from './Contact.tsx';


const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <Navigate to="/Home" replace />,
            },
            {
                path: "/Home",
                element: <Home />,
            },
            {
                path: "/Gallery",
                element: <Gallery />,
            },
            {
                path: "/Story",
                element: <Story />,
            },
            {
                path: "/Contact",
                element: <Contact />,
            },
        ],
    },
]);

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
)
