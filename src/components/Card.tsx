interface ImageProps {
  item: {
    id: string | number;
    image: string;
    category: string;
    color: string;
    label: string;
    number?: string;
  };
  mobile?: boolean;
}

const Card = ({ item, mobile = false }: ImageProps) => {
  const displayNumber = item.number ?? String(item.id).padStart(2, "0");

  return (
    <div
      key={item.id}
      className={`shrink-0 rounded-2xl relative overflow-hidden bg-cover bg-center cursor-pointer group
                ${mobile ? "w-[280px] h-[360px]" : "w-[400px] h-[500px]"}
            `}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent pointer-events-none z-[5]" />
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
      <img
        src={item.image}
        alt={item.label}
        loading="lazy"
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
      />

      <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 z-10">
        <span
          className="font-mono text-[12px] sm:text-[14px] block mb-1.5"
          style={{ color: item.color }}
        >
          {displayNumber}
        </span>
        <h2 className="font-display text-lg sm:text-2xl font-medium m-0 text-[#f5f5f5]">
          {item.label}
        </h2>
      </div>
    </div>
  );
};

export default Card;
