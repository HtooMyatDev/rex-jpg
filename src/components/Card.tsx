interface ImageProps {
    item: {
        id: number
        image: string
        category: string
        color: string
        label: string
        number: string
    }
}

const Card = ({ item }: ImageProps) => {

    return (
        <div
            key={item.id}
            className="shrink-0 w-[400px] h-[500px] rounded-2xl relative overflow-hidden bg-cover bg-center"
        >
            <img
                src={item.image}
                alt=""
                className="w-full h-full object-cover grayscale"
            />

            <div className="absolute bottom-8 left-8 z-10">
                <span className="text-[14px] block mb-8px" style={{ color: item.color }}>0{item.id}</span>
                <h2 className="text-2xl font-medium m-0 text-[#f5f5f5]">{item.label}</h2>
            </div>
        </div>
    )
}

export default Card
