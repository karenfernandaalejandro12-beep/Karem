import {
  Activity,
  ArrowRight,
  Feather,
  Flame,
  Heart,
  Layers,
  Sparkles,
} from 'lucide-react';
import { BRAND_ASSETS } from '../data/products';
import { CatalogFilters, Product, RoutePage, StoreConfig } from '../types/store';
import { formatPEN } from '../utils/format';
import { BrandImage } from './BrandImage';

interface HomePageProps {
  products: Product[];
  favorites: string[];
  storeConfig: StoreConfig;
  onNavigate: (page: RoutePage, filterOverrides?: Partial<CatalogFilters>) => void;
  onSelectProduct: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

interface FeaturedCategoryCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  filter: Partial<CatalogFilters>;
}

const FEATURED_CATEGORIES: FeaturedCategoryCard[] = [
  {
    id: 'hombre',
    title: 'ROPA DEPORTIVA PARA HOMBRE',
    subtitle: 'Comodidad técnica y diseño atlético',
    image: BRAND_ASSETS.catMen,
    imageAlt: 'Ropa deportiva para hombre FITNESS & ACTIVE',
    imagePosition: 'object-top',
    filter: {
      gender: 'hombre',
      category: 'todas',
      discipline: 'todas',
      onlyNew: false,
      onlySale: false,
    },
  },
  {
    id: 'mujer',
    title: 'ROPA DEPORTIVA PARA MUJER',
    subtitle: 'Ajuste ergonómico y estilo moderno',
    image: BRAND_ASSETS.catWomen,
    imageAlt: 'Ropa deportiva para mujer FITNESS & ACTIVE',
    imagePosition: 'object-top',
    filter: {
      gender: 'mujer',
      category: 'todas',
      discipline: 'todas',
      onlyNew: false,
      onlySale: false,
    },
  },
  {
    id: 'conjuntos',
    title: 'CONJUNTOS DEPORTIVOS',
    subtitle: 'Looks completos listos para entrenar',
    image: BRAND_ASSETS.catMatchingSets,
    imageAlt: 'Conjuntos deportivos FITNESS & ACTIVE',
    imagePosition: 'object-top',
    filter: {
      gender: 'todos',
      category: 'Conjuntos',
      discipline: 'todas',
      onlyNew: false,
      onlySale: false,
    },
  },
  {
    id: 'entrenamiento',
    title: 'ROPA PARA ENTRENAMIENTO',
    subtitle: 'Movilidad y soporte en cada rutina',
    image: BRAND_ASSETS.catTraining,
    imageAlt: 'Ropa para entrenamiento funcional y gimnasio FITNESS & ACTIVE',
    imagePosition: 'object-top',
    filter: {
      gender: 'todos',
      category: 'todas',
      discipline: 'Entrenamiento funcional',
      onlyNew: false,
      onlySale: false,
    },
  },
];

const BRAND_BENEFITS = [
  {
    icon: Feather,
    title: 'COMODIDAD',
    description: 'Prendas pensadas para acompañar tus movimientos.',
  },
  {
    icon: Sparkles,
    title: 'ESTILO',
    description: 'Diseños deportivos modernos.',
  },
  {
    icon: Layers,
    title: 'VERSATILIDAD',
    description: 'Opciones para diferentes actividades físicas.',
  },
  {
    icon: Flame,
    title: 'ACTITUD',
    description: 'Inspira una vida activa y saludable.',
  },
];

const RESET_CATALOG_FILTERS: Partial<CatalogFilters> = {
  gender: 'todos',
  category: 'todas',
  discipline: 'todas',
  onlyNew: false,
  onlySale: false,
  search: '',
};

export function HomePage({
  products,
  favorites,
  onNavigate,
  onSelectProduct,
  onToggleFavorite,
}: HomePageProps) {
  // Balanced real catalog selection (3 Mujer + 3 Hombre) strictly from registered catalog products
  const womenPool = [
    ...products.filter((p) => p.gender === 'mujer' && p.featured),
    ...products.filter((p) => p.gender === 'mujer' && !p.featured),
  ].slice(0, 3);

  const menPool = [
    ...products.filter((p) => p.gender === 'hombre' && p.featured),
    ...products.filter((p) => p.gender === 'hombre' && !p.featured),
  ].slice(0, 3);

  const featuredProducts: Product[] = [];
  const maxPairs = Math.max(womenPool.length, menPool.length);
  for (let i = 0; i < maxPairs; i++) {
    if (womenPool[i]) featuredProducts.push(womenPool[i]);
    if (menPool[i]) featuredProducts.push(menPool[i]);
  }

  return (
    <div className="bg-white text-[#062134]">
      {/* 1. BANNER PRINCIPAL PROFESIONAL (HERO SECTION) */}
      <section className="relative overflow-hidden bg-[#062134] min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] flex items-center">
        <div className="absolute inset-0">
          <BrandImage
            src={BRAND_ASSETS.heroGymDuo}
            alt="Modelos deportivos vistiendo prendas FITNESS & ACTIVE en gimnasio moderno"
            loading="eager"
            className="w-full h-full object-cover object-[74%_20%] sm:object-[66%_18%] lg:object-center"
          />
          {/* Measured navy contrast gradient preserving crisp legibility on left while keeping athletes vibrant on right */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#062134]/95 via-[#062134]/75 to-[#062134]/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#062134]/65 via-transparent to-transparent sm:hidden"
          />
        </div>

        {/* Subtle turquoise vertical architectural accent */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-0 top-0 bottom-0 w-1.5 bg-[#26B8C1]"
        />

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="max-w-[580px]">
            <p className="font-alternates text-[#26B8C1] text-xs sm:text-[13px] font-bold tracking-[0.22em] uppercase mb-5">
              FITNESS &amp; ACTIVE
            </p>
            <h1 className="text-white font-extrabold uppercase tracking-[-0.02em] leading-[1.03] text-[clamp(2.5rem,5.2vw,4.35rem)] mb-6">
              SUPERA TUS LÍMITES
            </h1>
            <p className="text-white/90 text-[16px] sm:text-[18px] leading-[1.65] max-w-[510px] mb-10 font-normal">
              Viste tu pasión por el deporte. Encuentra comodidad, estilo y rendimiento en cada
              entrenamiento.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('catalogo', RESET_CATALOG_FILTERS)}
                className="px-7 py-4 rounded-lg bg-[#26B8C1] text-[#062134] font-bold text-[13px] sm:text-[13.5px] tracking-[0.08em] uppercase hover:bg-white transition-colors duration-200 inline-flex items-center gap-2.5 shadow-lg shadow-[#062134]/30 whitespace-nowrap"
              >
                <span>EXPLORAR COLECCIÓN</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('nosotros')}
                className="px-7 py-4 rounded-lg bg-[#062134]/75 backdrop-blur-sm border border-white/55 text-white font-bold text-[13px] sm:text-[13.5px] tracking-[0.08em] uppercase hover:bg-white hover:text-[#062134] hover:border-white transition-colors duration-200 whitespace-nowrap"
              >
                CONOCER NUESTRA MARCA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECCIÓN DE CATEGORÍAS DESTACADAS */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-bold text-[#26B8C1] tracking-[0.2em] uppercase mb-2.5">
              Categorías destacadas
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#062134] tracking-tight leading-tight uppercase">
              ENCUENTRA TU ESTILO DEPORTIVO
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('catalogo', RESET_CATALOG_FILTERS)}
            className="text-sm font-bold text-[#062134] hover:text-[#26B8C1] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto"
          >
            <span>Explorar todo el catálogo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {FEATURED_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group relative rounded-2xl overflow-hidden bg-[#062134] aspect-[3/4] flex flex-col justify-end shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute inset-0">
                <BrandImage
                  src={category.image}
                  alt={category.imageAlt}
                  className={`w-full h-full object-cover ${category.imagePosition} transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#062134]/95 via-[#062134]/35 to-transparent transition-opacity duration-300 group-hover:from-[#062134]"
                />
              </div>

              <div className="relative z-10 p-6 flex flex-col items-start">
                <span className="w-8 h-0.5 bg-[#26B8C1] mb-3 transition-all duration-300 group-hover:w-12" />
                <h3 className="text-white font-extrabold text-[17px] sm:text-[18px] leading-snug tracking-tight uppercase mb-1.5">
                  {category.title}
                </h3>
                <p className="text-white/80 text-[13px] leading-relaxed mb-5">
                  {category.subtitle}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('catalogo', category.filter)}
                  className="w-full py-3 px-4 rounded-lg bg-white text-[#062134] font-bold text-xs tracking-[0.1em] uppercase hover:bg-[#26B8C1] hover:text-[#062134] transition-colors duration-200 inline-flex items-center justify-center gap-2"
                >
                  <span>VER COLECCIÓN</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. SECCIÓN DE PRODUCTOS DESTACADOS (SOLO PRENDAS REALES DEL CATÁLOGO) */}
      <section className="bg-[#F4F6F8] border-y border-[#E5EBF1] py-20 sm:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold text-[#26B8C1] tracking-[0.2em] uppercase mb-2.5">
                Selección de catálogo · Mujer y Hombre
              </p>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#062134] tracking-tight leading-tight uppercase">
                DESTACADOS FITNESS &amp; ACTIVE
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate('catalogo', {
                  ...RESET_CATALOG_FILTERS,
                  sortBy: 'destacados',
                })
              }
              className="text-sm font-bold text-[#062134] hover:text-[#26B8C1] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto"
            >
              <span>Ver todos los productos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {featuredProducts.map((product) => {
              const cover = product.gallery[0];
              const isFavorite = favorites.includes(product.id);
              const isContained = cover?.positionClass?.includes('object-contain');

              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-2xl border border-[#E5EBF1] hover:border-[#26B8C1]/60 hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[4/5] bg-white overflow-hidden border-b border-[#EEF2F6]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full h-full p-2 sm:p-3 focus:outline-none"
                      aria-label={`Ver ${product.name}`}
                    >
                      <BrandImage
                        src={cover?.url || ''}
                        alt={cover?.alt || product.name}
                        className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          isContained
                            ? 'object-contain'
                            : `object-cover ${cover?.positionClass || 'object-top'}`
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(product.id)}
                      aria-label={
                        isFavorite
                          ? `Quitar ${product.name} de favoritos`
                          : `Guardar ${product.name} en favoritos`
                      }
                      aria-pressed={isFavorite}
                      className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center transition-colors shadow-sm ${
                        isFavorite
                          ? 'bg-[#062134] text-[#26B8C1]'
                          : 'bg-white/95 text-[#062134] hover:text-[#26B8C1] border border-[#E5EBF1]'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={isFavorite ? 'currentColor' : 'none'}
                        strokeWidth={2}
                      />
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#526474]">
                        {product.gender} · {product.category}
                      </span>
                      <div className="flex items-center gap-1.5" aria-label="Colores disponibles">
                        {product.colors.slice(0, 3).map((color) => (
                          <span
                            key={color.name}
                            title={color.name}
                            className="w-3.5 h-3.5 rounded-full border border-[#CBD5DF]"
                            style={{ backgroundColor: color.hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="text-[17px] font-bold text-[#062134] leading-snug mb-3">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left hover:text-[#26B8C1] transition-colors"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <div className="flex items-baseline gap-2.5 mb-5">
                      <span className="text-[20px] font-extrabold text-[#062134] tabular-nums">
                        {formatPEN(product.price)}
                      </span>
                      {product.compareAtPrice && product.compareAtPrice > product.price && (
                        <span className="text-[13.5px] text-[#7A8C9C] line-through tabular-nums">
                          {formatPEN(product.compareAtPrice)}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="w-full py-3.5 px-5 rounded-lg bg-[#062134] text-white font-bold text-xs tracking-[0.12em] uppercase hover:bg-[#26B8C1] hover:text-[#062134] transition-colors duration-200 inline-flex items-center justify-center gap-2"
                      >
                        <span>VER PRODUCTO</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN DE IDENTIDAD DE MARCA (ESTILO DE VIDA) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 text-[#26B8C1] text-xs font-bold tracking-[0.2em] uppercase mb-4">
              <Activity className="w-4 h-4" strokeWidth={2.2} />
              <span>Identidad FITNESS &amp; ACTIVE</span>
            </div>

            <h2 className="text-[28px] sm:text-[38px] font-extrabold text-[#062134] tracking-tight leading-[1.12] uppercase mb-6">
              MÁS QUE ROPA DEPORTIVA, UN ESTILO DE VIDA
            </h2>

            <p className="text-[16px] sm:text-[17.5px] text-[#394D5E] leading-[1.75] mb-8">
              En FITNESS &amp; ACTIVE creemos que cada entrenamiento es una oportunidad para
              superarte. Ofrecemos prendas deportivas diseñadas para acompañarte en cada movimiento,
              combinando comodidad, estilo y actitud deportiva.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-[#E5EBF1]">
              <button
                type="button"
                onClick={() => onNavigate('nosotros')}
                className="px-6 py-3.5 rounded-lg bg-[#062134] text-white font-bold text-xs tracking-[0.12em] uppercase hover:bg-[#26B8C1] hover:text-[#062134] transition-colors inline-flex items-center gap-2"
              >
                <span>CONOCER NUESTRA MARCA</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3">
                <BrandImage
                  src={BRAND_ASSETS.logo}
                  alt="Logotipo oficial FITNESS & ACTIVE"
                  className="h-9 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden bg-[#F4F6F8] aspect-[4/3] shadow-lg border border-[#E5EBF1]">
              <BrandImage
                src={BRAND_ASSETS.lifestyleActiveDuo}
                alt="Atletas vistiendo ropa deportiva FITNESS & ACTIVE con energía y confianza"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#062134] via-[#26B8C1] to-[#26B8C1]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. SECCIÓN DE BENEFICIOS DE LA MARCA */}
      <section className="bg-[#F4F6F8] border-t border-[#E5EBF1] py-20 sm:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold text-[#26B8C1] tracking-[0.2em] uppercase mb-2.5">
              Nuestro compromiso
            </p>
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#062134] tracking-tight uppercase">
              DISEÑADO PARA CADA MOVIMIENTO
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="bg-white rounded-2xl p-7 border border-[#E5EBF1] hover:border-[#26B8C1]/60 hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#062134] text-[#26B8C1] flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <h3 className="text-[16px] font-extrabold text-[#062134] tracking-[0.06em] uppercase mb-2.5">
                    {benefit.title}
                  </h3>
                  <p className="text-[14.5px] text-[#526474] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. LLAMADO A LA ACCIÓN SECUNDARIO */}
      <section className="relative overflow-hidden bg-[#062134] text-white py-20 sm:py-24">
        {/* Subtle geometric architectural lighting accents in brand turquoise */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 w-96 h-96 rounded-full bg-[#26B8C1]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-24 w-80 h-80 rounded-full bg-[#26B8C1]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#26B8C1] to-transparent opacity-70"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-alternates text-[#26B8C1] text-xs sm:text-[13px] font-bold tracking-[0.22em] uppercase mb-4">
            FITNESS &amp; ACTIVE
          </p>
          <h2 className="text-[28px] sm:text-[40px] lg:text-[44px] font-extrabold tracking-tight leading-[1.1] uppercase mb-5">
            ES MOMENTO DE ACTIVAR TU MEJOR VERSIÓN
          </h2>
          <p className="text-white/85 text-[16px] sm:text-[18px] leading-relaxed max-w-2xl mx-auto mb-10">
            Descubre nuestra colección deportiva y encuentra tu próximo conjunto favorito.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('catalogo', RESET_CATALOG_FILTERS)}
            className="px-9 py-4 rounded-lg bg-[#26B8C1] text-[#062134] font-extrabold text-[13.5px] tracking-[0.12em] uppercase hover:bg-white transition-colors duration-200 inline-flex items-center gap-2.5 shadow-lg shadow-black/25"
          >
            <span>VER CATÁLOGO</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>
      </section>
    </div>
  );
}
