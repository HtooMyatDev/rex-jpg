import { createContext, useContext, useState, type ReactNode } from 'react';

interface LightboxContextType {
    isOpen: boolean;
    imageSrc: string | null;
    openLightbox: (src: string) => void;
    closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextType | undefined>(undefined);

export const LightboxProvider = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [imageSrc, setImageSrc] = useState<string | null>(null);

    const openLightbox = (src: string) => {
        setImageSrc(src);
        setIsOpen(true);
        // Lock body scroll
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setIsOpen(false);
        setTimeout(() => setImageSrc(null), 300); // clear after animation
        // Restore body scroll
        document.body.style.overflow = '';
    };

    return (
        <LightboxContext.Provider value={{ isOpen, imageSrc, openLightbox, closeLightbox }}>
            {children}
        </LightboxContext.Provider>
    );
};

export const useLightbox = () => {
    const context = useContext(LightboxContext);
    if (context === undefined) {
        throw new Error('useLightbox must be used within a LightboxProvider');
    }
    return context;
};
