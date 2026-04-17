type ProductCardProps = {
  title: string;
  material: string;
  price: string;
  imageSrc: string;
  imageAlt: string;
  badgeLabel?: string;
  badgeClassName?: string;
};

const ProductCard = ({
  title,
  material,
  price,
  imageSrc,
  imageAlt,
  badgeLabel,
  badgeClassName = "bg-secondary-fixed text-on-secondary-fixed",
}: ProductCardProps) => {
  return (
    <div className="flex flex-col group">
      <div className="relative mb-6 aspect-[3/4] overflow-hidden">
        <img
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          alt={imageAlt}
          src={imageSrc}
        />
        {badgeLabel ? (
          <div
            className={`absolute top-4 left-4 px-3 py-1 text-[10px] tracking-widest font-semibold uppercase ${badgeClassName}`.trim()}
          >
            {badgeLabel}
          </div>
        ) : null}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full bg-white/40 p-4 backdrop-blur-md transition-transform duration-300 group-hover:translate-y-0">
          <button className="w-full btn-gradient py-3 text-[10px] font-bold tracking-widest text-on-primary uppercase">
            Quick Add
          </button>
        </div>
      </div>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-serif text-lg text-on-surface">{title}</h3>
          <p className="mt-1 font-body text-xs uppercase tracking-wider text-on-surface-variant">
            {material}
          </p>
        </div>
        <span className="font-body font-semibold text-secondary">{price}</span>
      </div>
    </div>
  );
};

export default ProductCard;
