import { useEffect } from 'react';

interface SEOProps {
    title: string;
    description: string;
    image?: string;
}

const setMeta = (attr: string, key: string, content: string) => {
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (el) {
        el.setAttribute('content', content);
    } else {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        el.setAttribute('content', content);
        document.head.appendChild(el);
    }
};

const DEFAULT_IMAGE = 'https://res.cloudinary.com/dcyo7uz2m/image/upload/q_auto,f_auto/Date3';

export const useSEO = ({ title, description, image }: SEOProps) => {
    useEffect(() => {
        const fullTitle = `${title} | Htoo Myat Aung`;
        const ogImage = image || DEFAULT_IMAGE;

        // Title
        document.title = fullTitle;

        // Basic meta
        setMeta('name', 'description', description);

        // Open Graph
        setMeta('property', 'og:title', fullTitle);
        setMeta('property', 'og:description', description);
        setMeta('property', 'og:image', ogImage);

        // Twitter Card
        setMeta('name', 'twitter:title', fullTitle);
        setMeta('name', 'twitter:description', description);
        setMeta('name', 'twitter:image', ogImage);
    }, [title, description, image]);
};
