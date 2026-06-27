import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { RouterProvider, createBrowserRouter, Navigate } from 'react-router';
import Home from './Home.tsx';
import Gallery from './Gallery.tsx'
import Story from './Story.tsx';
import Contact from './Contact.tsx';
import NotFound from './NotFound.tsx';
import Services from './Services.tsx';
import Blog from './Blog.tsx';
import BlogPost from './BlogPost.tsx';
import PhotoDetail from './PhotoDetail.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';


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
                path: "/Gallery/:id",
                element: <PhotoDetail />,
            },
            {
                path: "/Story",
                element: <Story />,
            },
            {
                path: "/Contact",
                element: <Contact />,
            },
            {
                path: "/Services",
                element: <Services />,
            },
            {
                path: "/Blog",
                element: <Blog />,
            },
            {
                path: "/Blog/:slug",
                element: <BlogPost />,
            },
            {
                path: "*",
                element: <NotFound />,
            },
        ],
    },
]);

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <ThemeProvider>
            <RouterProvider router={router} />
        </ThemeProvider>
    </StrictMode>
)
