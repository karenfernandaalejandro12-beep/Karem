import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  X,
} from 'lucide-react';
import { Product, SizeOption, StoreConfig } from '../types/store';
import {
  buildWhatsAppUrl,
  calcDiscountPercent,
  formatPEN,
  getAvailabilityMeta,
} from '../utils/format';
import { BrandImage } from './BrandImage';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  favorites: string[];
  storeConfig: StoreConfig;
  onBackToCatalog: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (
    product: Product,
    size: SizeOption,
    colorName: string,
    colorHex: string,
    quantity: number,
    openCartDrawer?: boolean
  ) => void;
  onBuyNow: (
    product: Product,
    size: SizeOption,
    colorName: string,
    colorHex: string,
    quantity: number
  ) => void;
  onOpenStoreAdmin: () => void;
}

export function ProductDetailPage({
  product,
  allProducts,
  favorites,
  storeConfig,
  onBackToCatalog,
  onSelectProduct,
  onToggleFavorite,
  onAddToCart,
  onBuyNow,
  onOpenStoreAdmin,
}: ProductDetailPageProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<SizeOption>(product.sizes[1] || product.sizes[0]);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [copiedWhatsAppMsg, setCopiedWhatsAppMsg] = useState(false);
  const [showConfigHint, setShowConfigHint] = useState(false);

  // Sync state when switching between related products
  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedSize(product.sizes[1] || product.sizes[0]);
    setSelectedColorIdx(0);
    setQuantity(1);
    setShowConfigHint(false);
    setCopiedWhatsAppMsg(false);
  }, [product]);

  const activeImage = product.gallery[selectedImageIdx] || product.gallery[0];
  const selectedColor = product.colors[selectedColorIdx] || product.colors[0];
  const availability = getAvailabilityMeta(product.availability);
  const discount = calcDiscountPercent(product.price, product.compareAtPrice);
  const isFavorite = favorites.includes(product.id);

  const whatsAppInquiryMessage = [
    'Hola FITNESS & ACTIVE, deseo consultar por la siguiente prenda:',
    `- Producto: ${product.name} (${product.sku})`,
    `- Línea: ${product.gender === 'mujer' ? 'Mujer' : 'Hombre'}`,
    `- Talla: ${selectedSize}`,
    `- Color: ${selectedColor.name}`,
    `- Cantidad: ${quantity}`,
    `- Precio referencial: ${formatPEN(product.price * quantity)}`,
  ].join('\n');

  const whatsAppHref = buildWhatsAppUrl(storeConfig.whatsappNumber, whatsAppInquiryMessage);

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aScore =
        (a.gender === product.gender ? 2 : 0) +
        (a.disciplines.some((d) => product.disciplines.includes(d)) ? 1 : 0);
      const bScore =
        (b.gender === product.gender ? 2 : 0) +
        (b.disciplines.some((d) => product.disciplines.includes(d)) ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 4);

  const handleCopyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(whatsAppInquiryMessage);
      setCopiedWhatsAppMsg(true);
      setTimeout(() => setCopiedWhatsAppMsg(false), 2500);
    } catch {
      // Clipboard might be unavailable
    }
  };

  return (
    <div className="bg-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb / Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#062134] hover:text-[#26B8C1] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al catálogo</span>
          </button>

          <p className="text-xs text-[#526474]">
            Inicio / <span className="capitalize">{product.gender}</span> / {product.category}
          </p>
        </div>

        {/* Main Split: Sticky Gallery Left + Contiguous Purchase Module Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div
              className={`rounded-2xl overflow-hidden border border-[#E5EBF1] aspect-[3/4] max-h-[680px] w-full ${
                activeImage?.positionClass?.includes('object-contain') ? 'bg-white' : 'bg-[#F4F6F8]'
              }`}
            >
              <BrandImage
                src={activeImage?.url || ''}
                alt={activeImage?.alt || product.name}
                loading="eager"
                className={`w-full h-full ${
                  activeImage?.positionClass?.includes('object-contain')
                    ? activeImage.positionClass
                    : `object-cover ${activeImage?.positionClass || 'object-top'}`
                }`}
              />
            </div>

            {activeImage?.caption && (
              <p className="text-xs text-[#526474] mt-2.5">{activeImage.caption}</p>
            )}

            {product.gallery.length > 1 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mt-4">
                {product.gallery.map((img, idx) => (
                  <button
                    key={`${img.url}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`Ver foto ${idx + 1}: ${img.caption}`}
                    className={`rounded-xl overflow-hidden aspect-[3/4] border-2 transition-colors ${
                      img.positionClass?.includes('object-contain') ? 'bg-white' : 'bg-[#F4F6F8]'
                    } ${
                      selectedImageIdx === idx
                        ? 'border-[#26B8C1]'
                        : 'border-transparent hover:border-[#CBD5DF]'
                    }`}
                  >
                    <BrandImage
                      src={img.url}
                      alt={img.alt}
                      className={`w-full h-full ${
                        img.positionClass?.includes('object-contain')
                          ? img.positionClass
                          : `object-cover ${img.positionClass || 'object-top'}`
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#526474] mb-2">
                <span className="capitalize font-medium text-[#1E98A0]">{product.gender}</span>
                <span aria-hidden="true">·</span>
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>SKU {product.sku}</span>
              </div>

              <h1 className="text-[26px] sm:text-[32px] font-bold text-[#062134] leading-tight mb-3">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 tabular-nums mb-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#062134]">
                  {formatPEN(product.price)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <>
                    <span className="text-base text-[#7A8A99] line-through">
                      {formatPEN(product.compareAtPrice)}
                    </span>
                    {discount && (
                      <span className="text-xs font-bold text-[#1E98A0]">
                        Ahorra {discount}%
                      </span>
                    )}
                  </>
                )}
              </div>

              <p className={`text-xs font-semibold ${availability.textClass}`}>
                Estado: {availability.label}
              </p>
            </div>

            <div className="border-t border-[#E5EBF1] pt-5 space-y-5">
              {/* Color Selection */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="font-bold text-[#062134]">Color seleccionado</span>
                  <span className="text-[#526474] font-medium">{selectedColor.name}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((c, idx) => {
                    const active = idx === selectedColorIdx;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColorIdx(idx)}
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#062134] bg-[#F4F6F8] text-[#062134]'
                            : 'border-[#CBD5DF] bg-white text-[#394D5E] hover:border-[#062134]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-[#CBD5DF] shrink-0"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selection + Size Guide */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold text-[#062134]">
                    Talla: <span className="font-medium text-[#526474]">{selectedSize}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E98A0] hover:text-[#062134] underline underline-offset-4"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Guía de tallas</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[52px] h-11 px-3 rounded-lg text-sm font-semibold border transition-colors ${
                          active
                            ? 'bg-[#062134] text-white border-[#062134]'
                            : 'bg-white text-[#062134] border-[#CBD5DF] hover:border-[#062134]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#062134]">Cantidad</span>
                <div className="inline-flex items-center border border-[#CBD5DF] rounded-lg overflow-hidden">
                  <button
                    type="button"
                    aria-label="Disminuir cantidad"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-11 text-center text-sm font-bold text-[#062134] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Aumentar cantidad"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="w-10 h-10 flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="space-y-3 pt-1">
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    disabled={!availability.canBuy}
                    onClick={() =>
                      onAddToCart(
                        product,
                        selectedSize,
                        selectedColor.name,
                        selectedColor.hex,
                        quantity,
                        true
                      )
                    }
                    className="flex-1 py-3.5 px-5 rounded-lg bg-[#26B8C1] text-[#062134] font-bold text-sm tracking-wide hover:bg-[#1E98A0] hover:text-white transition-colors inline-flex items-center justify-center gap-2 disabled:bg-[#CBD5DF] disabled:text-[#526474] disabled:cursor-not-allowed"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>AGREGAR AL CARRITO</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(product.id)}
                    aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                    className={`w-12 h-12 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                      isFavorite
                        ? 'border-[#26B8C1] bg-[#E9F8F9] text-[#26B8C1]'
                        : 'border-[#CBD5DF] bg-white text-[#062134] hover:border-[#062134]'
                    }`}
                  >
                    <Heart
                      className={`w-5 h-5 ${isFavorite ? 'fill-[#26B8C1]' : ''}`}
                      strokeWidth={1.8}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!availability.canBuy}
                  onClick={() =>
                    onBuyNow(
                      product,
                      selectedSize,
                      selectedColor.name,
                      selectedColor.hex,
                      quantity
                    )
                  }
                  className="w-full py-3.5 px-5 rounded-lg bg-[#062134] text-white font-bold text-sm tracking-wide hover:bg-[#0D3450] transition-colors disabled:bg-[#CBD5DF] disabled:text-[#526474] disabled:cursor-not-allowed"
                >
                  COMPRAR AHORA
                </button>

                {whatsAppHref ? (
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 rounded-lg border border-[#062134] text-[#062134] font-bold text-sm tracking-wide hover:bg-[#F4F6F8] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-[#26B8C1]" />
                    <span>CONSULTAR POR WHATSAPP</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowConfigHint((prev) => !prev)}
                    className="w-full py-3.5 px-5 rounded-lg border border-[#062134] text-[#062134] font-bold text-sm tracking-wide hover:bg-[#F4F6F8] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-[#26B8C1]" />
                    <span>CONSULTAR POR WHATSAPP</span>
                  </button>
                )}

                {showConfigHint && !whatsAppHref && (
                  <div className="p-4 rounded-xl bg-[#F4F6F8] border border-[#DDE3EA] text-xs text-[#394D5E] space-y-2.5">
                    <p className="font-semibold text-[#062134]">
                      Número oficial de WhatsApp Business aún no configurado
                    </p>
                    <p>
                      Por seguridad y veracidad, esta tienda no utiliza números inventados. Puedes
                      copiar tu consulta lista para enviar o configurar el número oficial de la
                      empresa.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleCopyInquiry}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white border border-[#CBD5DF] font-semibold text-[#062134] hover:border-[#26B8C1]"
                      >
                        {copiedWhatsAppMsg ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1E98A0]" />
                            <span>Mensaje copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar consulta</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={onOpenStoreAdmin}
                        className="px-3 py-2 rounded-md bg-[#062134] text-white font-semibold hover:bg-[#26B8C1] hover:text-[#062134] transition-colors"
                      >
                        Configurar número WhatsApp
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Product Details & Specifications */}
            <div className="border-t border-[#E5EBF1] pt-6 space-y-5">
              <div>
                <h2 className="text-sm font-bold text-[#062134] mb-2">Descripción y beneficios</h2>
                <p className="text-[14px] text-[#394D5E] leading-relaxed mb-3">
                  {product.description}
                </p>
                <ul className="space-y-1.5 text-[13.5px] text-[#394D5E]">
                  {product.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#26B8C1] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#EFF3F7]">
                <h2 className="text-sm font-bold text-[#062134] mb-1.5">
                  Composición del material y cuidado
                </h2>
                <p className="text-[13.5px] text-[#394D5E] mb-1.5">{product.material}</p>
                <p className="text-[13px] text-[#526474]">{product.careInstructions}</p>
              </div>

              <div className="pt-4 border-t border-[#EFF3F7]">
                <h2 className="text-sm font-bold text-[#062134] mb-1.5">
                  Recomendaciones de uso
                </h2>
                <p className="text-[13.5px] text-[#394D5E] mb-2">{product.usageRecommendations}</p>
                <p className="text-xs text-[#526474]">
                  Disciplinas sugeridas:{' '}
                  <span className="font-semibold text-[#062134]">
                    {product.disciplines.join(' · ')}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-16 sm:mt-20 pt-12 border-t border-[#E5EBF1]">
          <h2 className="text-xl sm:text-2xl font-bold text-[#062134] mb-7">
            Productos relacionados
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                isFavorite={favorites.includes(rel.id)}
                onSelectProduct={onSelectProduct}
                onToggleFavorite={onToggleFavorite}
                onQuickAdd={(p) =>
                  onAddToCart(p, p.sizes[1] || p.sizes[0], p.colors[0].name, p.colors[0].hex, 1, true)
                }
              />
            ))}
          </div>
        </section>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#062134]/60 backdrop-blur-xs"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-[#E5EBF1] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E5EBF1]">
              <div>
                <h2 id="size-guide-title" className="text-lg font-bold text-[#062134]">
                  Guía de tallas referencial ({product.gender === 'mujer' ? 'Mujer' : 'Hombre'})
                </h2>
                <p className="text-xs text-[#526474] mt-0.5">
                  Medidas corporales expresadas en centímetros (cm)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Cerrar guía de tallas"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse tabular-nums">
                <thead>
                  <tr className="border-b border-[#DDE3EA] text-xs font-bold text-[#062134] bg-[#F4F6F8]">
                    <th className="py-2.5 px-3">Talla</th>
                    <th className="py-2.5 px-3">
                      {product.gender === 'mujer' ? 'Busto (cm)' : 'Pecho (cm)'}
                    </th>
                    <th className="py-2.5 px-3">Cintura (cm)</th>
                    <th className="py-2.5 px-3">Cadera (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFF3F7] text-[#394D5E]">
                  {(product.gender === 'mujer'
                    ? [
                        ['XS', '78 – 83', '60 – 65', '86 – 91'],
                        ['S', '84 – 89', '66 – 71', '92 – 97'],
                        ['M', '90 – 95', '72 – 77', '98 – 103'],
                        ['L', '96 – 102', '78 – 84', '104 – 110'],
                        ['XL', '103 – 110', '85 – 92', '111 – 118'],
                      ]
                    : [
                        ['S', '90 – 96', '76 – 82', '90 – 96'],
                        ['M', '97 – 103', '83 – 89', '97 – 103'],
                        ['L', '104 – 110', '90 – 96', '104 – 110'],
                        ['XL', '111 – 118', '97 – 104', '111 – 118'],
                      ]
                  ).map(([sz, chest, waist, hip]) => (
                    <tr key={sz}>
                      <td className="py-2.5 px-3 font-bold text-[#062134]">{sz}</td>
                      <td className="py-2.5 px-3">{chest}</td>
                      <td className="py-2.5 px-3">{waist}</td>
                      <td className="py-2.5 px-3">{hip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-[#526474] mt-4 leading-relaxed">
              Recomendación: si te encuentras entre dos tallas, elige la menor para un ajuste más
              ceñido o la mayor para mayor holgura. Medidas referenciales editables según el tallaje
              final de cada lote.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
