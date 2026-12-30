import { lazy, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { RouterProvider, createBrowserRouter, Navigate } from 'react-router'
import Home from './Home.tsx'

const Gallery = lazy(() => import('./Gallery.tsx'))
const Story = lazy(() => import('./Story.tsx'))
const Contact = lazy(() => import('./Contact.tsx'))
const NotFound = lazy(() => import('./NotFound.tsx'))
const Services = lazy(() => import('./Services.tsx'))
const Blog = lazy(() => import('./Blog.tsx'))
const BlogPost = lazy(() => import('./BlogPost.tsx'))
const PhotoDetail = lazy(() => import('./PhotoDetail.tsx'))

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
        <RouterProvider router={router} />
    </StrictMode>
)
