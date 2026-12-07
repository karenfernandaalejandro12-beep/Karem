import { useState } from 'react';
import {
  ArrowRight,
  Heart,
  RotateCcw,
  Search,
  Settings2,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND_ASSETS } from '../data/products';
import {
  AvailabilityStatus,
  CatalogFilters,
  Product,
  RoutePage,
  StoreConfig,
} from '../types/store';
import { formatPEN, normalizeWhatsAppDigits } from '../utils/format';
import { BrandImage } from './BrandImage';

/* ==================== 1. SEARCH MODAL ==================== */
interface SearchModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSearchInCatalog: (query: string) => void;
}

export function SearchModal({
  open,
  products,
  onClose,
  onSelectProduct,
  onSearchInCatalog,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products
        .filter((p) =>
          [p.name, p.category, p.gender, p.description, ...p.disciplines]
            .join(' ')
            .toLowerCase()
            .includes(trimmed)
        )
        .slice(0, 6)
    : products.filter((p) => p.featured).slice(0, 4);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Buscador de productos"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#062134]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#E5EBF1] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#E5EBF1] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#26B8C1] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && query.trim()) {
                onSearchInCatalog(query.trim());
                onClose();
              }
            }}
            placeholder="Buscar leggings, polos deportivos, shorts, pilates, running..."
            className="flex-1 text-sm sm:text-base text-[#062134] placeholder:text-[#8A9AA8] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar buscador"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 max-h-[65vh] overflow-y-auto">
          <p className="text-xs font-semibold text-[#526474] mb-3">
            {trimmed ? `Resultados para "${query}"` : 'Sugerencias destacadas'}
          </p>

          {matches.length === 0 ? (
            <p className="text-sm text-[#526474] py-6 text-center">
              No encontramos prendas con ese término. Intenta con &quot;polo&quot;, &quot;short&quot;,
              &quot;casaca&quot; o &quot;conjunto&quot;.
            </p>
          ) : (
            <ul className="divide-y divide-[#EFF3F7]">
              {matches.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(p);
                      onClose();
                    }}
                    className="w-full py-3 flex items-center gap-3.5 text-left hover:bg-[#F4F6F8] px-2 rounded-lg transition-colors"
                  >
                    <div className="w-12 h-15 rounded-md overflow-hidden bg-[#F4F6F8] shrink-0">
                      <BrandImage
                        src={p.gallery[0]?.url || ''}
                        alt={p.name}
                        className={`w-full h-full object-cover ${
                          p.gallery[0]?.positionClass || 'object-top'
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#526474] capitalize">
                        {p.gender} · {p.category}
                      </p>
                      <p className="text-sm font-semibold text-[#062134] truncate">{p.name}</p>
                    </div>
                    <span className="text-sm font-bold text-[#062134] tabular-nums shrink-0">
                      {formatPEN(p.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {trimmed && (
            <div className="pt-4 mt-3 border-t border-[#EFF3F7]">
              <button
                type="button"
                onClick={() => {
                  onSearchInCatalog(query.trim());
                  onClose();
                }}
                className="w-full py-2.5 rounded-lg bg-[#062134] text-white text-xs font-bold hover:bg-[#26B8C1] hover:text-[#062134] transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>Ver todos los resultados en el catálogo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== 2. FAVORITES DRAWER ==================== */
interface FavoritesDrawerProps {
  open: boolean;
  products: Product[];
  favoriteIds: string[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

export function FavoritesDrawer({
  open,
  products,
  favoriteIds,
  onClose,
  onSelectProduct,
  onToggleFavorite,
  onQuickAdd,
}: FavoritesDrawerProps) {
  if (!open) return null;

  const favoriteProducts = products.filter((p) => favoriteIds.includes(p.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="favorites-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div className="fixed inset-0 bg-[#062134]/55 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-[#E5EBF1] flex items-center justify-between">
          <div>
            <h2 id="favorites-title" className="text-base font-bold text-[#062134]">
              Tus favoritos
            </h2>
            <p className="text-xs text-[#526474] tabular-nums">
              {favoriteProducts.length}{' '}
              {favoriteProducts.length === 1 ? 'prenda guardada' : 'prendas guardadas'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar favoritos"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {favoriteProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#F4F6F8] flex items-center justify-center text-[#26B8C1] mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <p className="text-base font-bold text-[#062134] mb-1.5">
                Aún no tienes prendas guardadas
              </p>
              <p className="text-sm text-[#526474] max-w-xs">
                Toca el ícono de corazón en cualquier prenda para guardarla y compararla luego.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#EFF3F7]">
              {favoriteProducts.map((p) => (
                <li key={p.id} className="py-4 flex gap-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(p);
                      onClose();
                    }}
                    className="w-20 h-24 rounded-lg overflow-hidden bg-[#F4F6F8] shrink-0"
                  >
                    <BrandImage
                      src={p.gallery[0]?.url || ''}
                      alt={p.name}
                      className={`w-full h-full object-cover ${
                        p.gallery[0]?.positionClass || 'object-top'
                      }`}
                    />
                  </button>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProduct(p);
                          onClose();
                        }}
                        className="text-left text-sm font-semibold text-[#062134] hover:text-[#26B8C1] line-clamp-2"
                      >
                        {p.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(p.id)}
                        aria-label={`Quitar ${p.name} de favoritos`}
                        className="p-1 text-[#7A8A99] hover:text-[#B42318]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#526474] capitalize mt-0.5">
                      {p.gender} · {p.category}
                    </p>
                    <div className="mt-auto pt-2 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#062134] tabular-nums">
                        {formatPEN(p.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onQuickAdd(p);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#062134] text-white text-xs font-semibold hover:bg-[#26B8C1] hover:text-[#062134] transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Al carrito</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== 3. STORE & CATALOG EDITOR DRAWER ==================== */
interface StoreAdminDrawerProps {
  open: boolean;
  products: Product[];
  storeConfig: StoreConfig;
  onClose: () => void;
  onUpdateConfig: (next: StoreConfig) => void;
  onUpdateProduct: (productId: string, patch: Partial<Product>) => void;
  onResetDefaults: () => void;
}

export function StoreAdminDrawer({
  open,
  products,
  storeConfig,
  onClose,
  onUpdateConfig,
  onUpdateProduct,
  onResetDefaults,
}: StoreAdminDrawerProps) {
  const [tab, setTab] = useState<'config' | 'catalog'>('config');

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="store-admin-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div className="fixed inset-0 bg-[#062134]/60 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl bg-white h-full flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-[#E5EBF1] flex items-center justify-between">
          <div>
            <h2 id="store-admin-title" className="text-base font-bold text-[#062134]">
              Panel editable de tienda y catálogo demo
            </h2>
            <p className="text-xs text-[#526474]">
              Los cambios se guardan en este navegador para pruebas y personalización.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de configuración"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 pb-3 border-b border-[#EFF3F7] flex gap-2">
          <button
            type="button"
            onClick={() => setTab('config')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
              tab === 'config'
                ? 'bg-[#062134] text-white'
                : 'bg-[#F4F6F8] text-[#394D5E] hover:text-[#062134]'
            }`}
          >
            WhatsApp, contacto y ofertas
          </button>
          <button
            type="button"
            onClick={() => setTab('catalog')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
              tab === 'catalog'
                ? 'bg-[#062134] text-white'
                : 'bg-[#F4F6F8] text-[#394D5E] hover:text-[#062134]'
            }`}
          >
            Catálogo editable ({products.length})
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {tab === 'config' ? (
            <>
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#062134]">
                  WhatsApp Business y contacto oficial
                </h3>
                <div>
                  <label className="block text-xs font-semibold text-[#062134] mb-1">
                    Número oficial de WhatsApp Business (con código 51)
                  </label>
                  <input
                    type="text"
                    value={storeConfig.whatsappNumber}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...storeConfig,
                        whatsappNumber: normalizeWhatsAppDigits(e.target.value),
                      })
                    }
                    placeholder="Ej. 51987654321 (dejar vacío si aún no se publica)"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#062134] mb-1">
                    Correo corporativo
                  </label>
                  <input
                    type="email"
                    value={storeConfig.corporateEmail}
                    onChange={(e) =>
                      onUpdateConfig({ ...storeConfig, corporateEmail: e.target.value })
                    }
                    placeholder="Ej. ventas@fitnessandactive.pe"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#062134] mb-1">
                    Dirección de tienda en Callao
                  </label>
                  <input
                    type="text"
                    value={storeConfig.storeAddress}
                    onChange={(e) =>
                      onUpdateConfig({ ...storeConfig, storeAddress: e.target.value })
                    }
                    placeholder="Dirección exacta en Callao, Perú"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#062134] mb-1">
                    Horarios de atención
                  </label>
                  <input
                    type="text"
                    value={storeConfig.businessHours}
                    onChange={(e) =>
                      onUpdateConfig({ ...storeConfig, businessHours: e.target.value })
                    }
                    placeholder="Ej. Lunes a sábado de 9:00 a. m. a 7:00 p. m."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#062134] mb-1">
                      Instagram
                    </label>
                    <input
                      type="text"
                      value={storeConfig.instagramHandle}
                      onChange={(e) =>
                        onUpdateConfig({ ...storeConfig, instagramHandle: e.target.value })
                      }
                      placeholder="@cuenta"
                      className="w-full px-3 py-2 rounded-lg border border-[#CBD5DF] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#062134] mb-1">
                      Facebook
                    </label>
                    <input
                      type="text"
                      value={storeConfig.facebookHandle}
                      onChange={(e) =>
                        onUpdateConfig({ ...storeConfig, facebookHandle: e.target.value })
                      }
                      placeholder="Página oficial"
                      className="w-full px-3 py-2 rounded-lg border border-[#CBD5DF] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#062134] mb-1">
                      TikTok
                    </label>
                    <input
                      type="text"
                      value={storeConfig.tiktokHandle}
                      onChange={(e) =>
                        onUpdateConfig({ ...storeConfig, tiktokHandle: e.target.value })
                      }
                      placeholder="@cuenta"
                      className="w-full px-3 py-2 rounded-lg border border-[#CBD5DF] text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E5EBF1] space-y-3">
                <h3 className="text-sm font-bold text-[#062134]">
                  Promoción de primera compra y entrega
                </h3>
                <label className="flex items-center gap-2.5 text-sm text-[#062134] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={storeConfig.firstPurchasePromoEnabled}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...storeConfig,
                        firstPurchasePromoEnabled: e.target.checked,
                      })
                    }
                    className="w-4 h-4 accent-[#26B8C1]"
                  />
                  <span>Habilitar promoción de primera compra</span>
                </label>

                {storeConfig.firstPurchasePromoEnabled && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#062134] mb-1">
                        Código promocional
                      </label>
                      <input
                        type="text"
                        value={storeConfig.firstPurchasePromoCode}
                        onChange={(e) =>
                          onUpdateConfig({
                            ...storeConfig,
                            firstPurchasePromoCode: e.target.value.toUpperCase(),
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#CBD5DF] text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#062134] mb-1">
                        Porcentaje (%)
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={50}
                        value={storeConfig.firstPurchasePromoPercent}
                        onChange={(e) =>
                          onUpdateConfig({
                            ...storeConfig,
                            firstPurchasePromoPercent: Math.max(
                              1,
                              Math.min(50, Number(e.target.value) || 10)
                            ),
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#CBD5DF] text-xs tabular-nums"
                      />
                    </div>
                  </div>
                )}

                <label className="flex items-center gap-2.5 text-sm text-[#062134] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={storeConfig.deliveryOptionsConfigured}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...storeConfig,
                        deliveryOptionsConfigured: e.target.checked,
                      })
                    }
                    className="w-4 h-4 accent-[#26B8C1]"
                  />
                  <span>Habilitar selector de recojo en tienda y envío en el pedido</span>
                </label>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-[#526474]">
                Edita el nombre, precio en soles o disponibilidad de cualquiera de los 12 productos
                demostrativos.
              </p>
              {products.map((p) => (
                <div
                  key={p.id}
                  className="p-4 rounded-xl bg-[#F4F6F8] border border-[#E5EBF1] space-y-2.5"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#526474]">
                    <span className="capitalize font-semibold text-[#1E98A0]">
                      {p.gender} · {p.category}
                    </span>
                    <span>{p.sku}</span>
                  </div>
                  <input
                    type="text"
                    value={p.name}
                    onChange={(e) => onUpdateProduct(p.id, { name: e.target.value })}
                    className="w-full px-3 py-2 rounded-md border border-[#CBD5DF] bg-white text-xs font-semibold text-[#062134]"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[11px] text-[#526474] mb-1">Precio (S/)</label>
                      <input
                        type="number"
                        min={1}
                        step={1}
                        value={p.price}
                        onChange={(e) =>
                          onUpdateProduct(p.id, {
                            price: Math.max(1, Number(e.target.value) || 1),
                          })
                        }
                        className="w-full px-2.5 py-1.5 rounded-md border border-[#CBD5DF] bg-white text-xs tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#526474] mb-1">
                        Precio anterior
                      </label>
                      <input
                        type="number"
                        min={0}
                        step={1}
                        value={p.compareAtPrice || ''}
                        placeholder="Opcional"
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          onUpdateProduct(p.id, {
                            compareAtPrice: val > p.price ? val : undefined,
                            isOnSale: val > p.price,
                          });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-md border border-[#CBD5DF] bg-white text-xs tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#526474] mb-1">Estado</label>
                      <select
                        value={p.availability}
                        onChange={(e) =>
                          onUpdateProduct(p.id, {
                            availability: e.target.value as AvailabilityStatus,
                          })
                        }
                        className="w-full px-2 py-1.5 rounded-md border border-[#CBD5DF] bg-white text-xs"
                      >
                        <option value="disponible">Disponible</option>
                        <option value="pocas_unidades">Pocas unidades</option>
                        <option value="agotado">Agotado</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#E5EBF1] bg-[#F4F6F8] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526474] hover:text-[#062134]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurar valores iniciales</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#062134] text-white text-xs font-bold hover:bg-[#26B8C1] hover:text-[#062134] transition-colors"
          >
            Guardar y cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==================== 4. FOOTER ==================== */
interface FooterProps {
  onNavigate: (page: RoutePage, filterOverrides?: Partial<CatalogFilters>) => void;
  onOpenLegal: (tab: 'faq' | 'privacidad' | 'cambios' | 'reclamaciones') => void;
  onOpenStoreAdmin: () => void;
}

export function Footer({ onNavigate, onOpenLegal, onOpenStoreAdmin }: FooterProps) {
  return (
    <footer className="bg-[#062134] text-white border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column with Preserved Official Imagotipo */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              aria-label="FITNESS & ACTIVE Inicio"
              className="inline-block bg-white rounded-xl px-4 py-2.5"
            >
              <img
                src={BRAND_ASSETS.logo}
                alt="FITNESS & ACTIVE — Viste tu mejor versión"
                className="h-12 w-auto object-contain"
              />
            </button>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Ropa deportiva moderna para mujeres y hombres en Lima Metropolitana y Callao.
              Comodidad, funcionalidad y estilo en cada movimiento.
            </p>
            <p className="text-xs text-white/60">Callao, Perú · Precios en soles peruanos (S/)</p>
          </div>

          {/* Store Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#26B8C1]">Tienda</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('catalogo', {
                      gender: 'mujer',
                      category: 'todas',
                      discipline: 'todas',
                      onlyNew: false,
                      onlySale: false,
                    })
                  }
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Ropa para Mujer
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('catalogo', {
                      gender: 'hombre',
                      category: 'todas',
                      discipline: 'todas',
                      onlyNew: false,
                      onlySale: false,
                    })
                  }
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Ropa para Hombre
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('disciplinas')}
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Disciplinas y Guías
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('catalogo', {
                      gender: 'todos',
                      category: 'todas',
                      discipline: 'todas',
                      onlyNew: true,
                      onlySale: false,
                    })
                  }
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Novedades
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('catalogo', {
                      gender: 'todos',
                      category: 'todas',
                      discipline: 'todas',
                      onlyNew: false,
                      onlySale: true,
                    })
                  }
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Ofertas
                </button>
              </li>
            </ul>
          </div>

          {/* Brand & Customer Help */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#26B8C1]">
              Empresa y ayuda
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Blog y Consejos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('nosotros')}
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Nosotros
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contacto')}
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Contacto
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('faq')}
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Preguntas frecuentes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('cambios')}
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Cambios y devoluciones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacidad')}
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Política de privacidad
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('reclamaciones')}
                  className="hover:text-[#26B8C1] transition-colors"
                >
                  Libro de Reclamaciones
                </button>
              </li>
            </ul>
          </div>

          {/* Store Configuration Shortcut */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#26B8C1]">
              Administración
            </h3>
            <p className="text-xs text-white/70 leading-relaxed">
              Administra tus productos, promociones y el número oficial de WhatsApp Business.
            </p>
            <button
              type="button"
              onClick={onOpenStoreAdmin}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 border border-white/20 text-xs font-semibold text-white hover:bg-[#26B8C1] hover:text-[#062134] hover:border-[#26B8C1] transition-colors"
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>Configurar tienda</span>
            </button>
          </div>
        </div>

        {/* Legal Copyright Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} FITNESS &amp; ACTIVE E.I.R.L. · Callao, Perú. Todos los
            derechos reservados.
          </p>
          <p>Viste tu mejor versión.</p>
        </div>
      </div>
    </footer>
  );
}
