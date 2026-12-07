import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types/store';
import { calcDiscountPercent, formatPEN, getAvailabilityMeta } from '../utils/format';
import { BrandImage } from './BrandImage';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onSelectProduct: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onSelectProduct,
  onToggleFavorite,
  onQuickAdd,
}: ProductCardProps) {
  const cover = product.gallery[0];
  const discount = calcDiscountPercent(product.price, product.compareAtPrice);
  const availability = getAvailabilityMeta(product.availability);

  return (
    <article className="group flex flex-col bg-white rounded-xl overflow-hidden border border-[#E7EDF3] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(6,33,52,0.14)]">
      {/* Studio Lookbook Image Area */}
      <div
        className={`relative aspect-[3/4] overflow-hidden ${
          cover?.positionClass?.includes('object-contain') ? 'bg-white' : 'bg-[#F4F6F8]'
        }`}
      >
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          aria-label={`Ver detalle de ${product.name}`}
          className="block w-full h-full text-left overflow-hidden"
        >
          <BrandImage
            src={cover?.url || ''}
            alt={cover?.alt || product.name}
            fallbackTitle={product.name}
            className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
              cover?.positionClass?.includes('object-contain')
                ? cover.positionClass
                : `object-cover ${cover?.positionClass || 'object-top'}`
            }`}
          />
        </button>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          aria-label={
            isFavorite
              ? `Quitar ${product.name} de favoritos`
              : `Agregar ${product.name} a favoritos`
          }
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/92 backdrop-blur-sm flex items-center justify-center text-[#062134] shadow-sm transition-colors hover:bg-white hover:text-[#26B8C1]"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? 'fill-[#26B8C1] text-[#26B8C1]' : 'text-[#062134]'
            }`}
            strokeWidth={1.9}
          />
        </button>

        {/* Single Subtle Status Callout (max 1 clean tag, never badge clusters) */}
        {(discount || product.isNew) && (
          <div className="absolute top-3 left-3 bg-[#062134]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md tracking-wide">
            {discount ? `-${discount}%` : 'Nuevo'}
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        {/* Clean Unboxed Metadata */}
        <div className="flex items-center gap-1.5 text-[12px] text-[#526474] mb-1.5">
          <span className="capitalize">{product.gender}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.category}</span>
        </div>

        {/* Title */}
        <h3 className="text-[15.5px] font-semibold text-[#062134] leading-snug mb-2 line-clamp-2 min-h-[2.6rem]">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-left hover:text-[#26B8C1] transition-colors"
          >
            {product.name}
          </button>
        </h3>

        {/* Color Swatches & Sizes summary */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5" aria-label="Colores disponibles">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3.5 h-3.5 rounded-full border border-[#CBD5DF] shrink-0"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
          <span className="text-[12px] text-[#526474] truncate">
            Tallas {product.sizes[0]}–{product.sizes[product.sizes.length - 1]}
          </span>
        </div>

        {/* Price & Availability Row */}
        <div className="mt-auto pt-3 border-t border-[#EFF3F7] flex items-end justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-[16px] font-bold text-[#062134]">
                {formatPEN(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-[12.5px] text-[#7A8A99] line-through">
                  {formatPEN(product.compareAtPrice)}
                </span>
              )}
            </div>
            <p className={`text-[11.5px] font-medium mt-0.5 ${availability.textClass}`}>
              {availability.label}
            </p>
          </div>

          <button
            type="button"
            disabled={!availability.canBuy}
            onClick={() => onQuickAdd(product)}
            aria-label={`Agregar ${product.name} al carrito`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-[12.5px] font-semibold whitespace-nowrap shrink-0 transition-colors bg-[#062134] text-white hover:bg-[#26B8C1] disabled:bg-[#CBD5DF] disabled:text-[#526474] disabled:cursor-not-allowed"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Agregar</span>
          </button>
        </div>
      </div>
    </article>
  );
}
