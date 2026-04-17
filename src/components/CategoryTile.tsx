import { Link } from "react-router-dom";

type CategoryTileProps = {
  title: string;
  ctaLabel: string;
  to: string;
  imageSrc: string;
  imageAlt: string;
  className?: string;
};

const CategoryTile = ({
  title,
  ctaLabel,
  to,
  imageSrc,
  imageAlt,
  className = "",
}: CategoryTileProps) => {
  return (
    <div
      className={`relative group overflow-hidden bg-surface-container-low ${className}`.trim()}
    >
      <img
        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
        alt={imageAlt}
        src={imageSrc}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      <div className="absolute bottom-10 left-10 text-white">
        <span className="block mb-2 font-serif text-3xl">{title}</span>
        <Link
          className="font-label text-[0.7rem] tracking-widest uppercase border-b border-white/70 pb-1"
          to={to}
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
};

export default CategoryTile;
