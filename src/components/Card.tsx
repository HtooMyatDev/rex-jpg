interface ImageProps {
    item: {
        id: number
        image: string
        category: string
        color: string
        label: string
        number: string
    }
    mobile?: boolean
}

import { useLightbox } from '../context/LightboxContext'

const Card = ({ item, mobile = false }: ImageProps) => {
    const { openLightbox } = useLightbox()

    return (
        <div
            key={item.id}
            className={`shrink-0 rounded-2xl relative overflow-hidden bg-cover bg-center cursor-pointer group
                ${mobile ? 'w-[280px] h-[360px]' : 'w-[400px] h-[500px]'}
            `}
            onClick={() => openLightbox(item.image)}
        >
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
            <img
                src={item.image}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover grayscale"
            />

            <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 z-10">
                <span className="text-[12px] sm:text-[14px] block mb-2" style={{ color: item.color }}>0{item.id}</span>
                <h2 className="text-lg sm:text-2xl font-medium m-0 text-[#f5f5f5]">{item.label}</h2>
            </div>
        </div>
    )
}

export default Card
