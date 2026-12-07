import { useMemo, useState } from 'react';
import {
  RotateCcw,
  Search,
  Settings2,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { ALL_DISCIPLINES, MEN_CATEGORIES, WOMEN_CATEGORIES } from '../data/products';
import {
  CatalogFilters,
  Product,
  ProductCategory,
  SizeOption,
  StoreConfig,
} from '../types/store';
import { formatPEN } from '../utils/format';
import { ProductCard } from './ProductCard';

interface CatalogPageProps {
  products: Product[];
  filters: CatalogFilters;
  favorites: string[];
  storeConfig: StoreConfig;
  onUpdateFilters: (next: Partial<CatalogFilters>) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onOpenStoreAdmin: () => void;
}

const ALL_SIZES: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL'];

const ALL_CATEGORIES: ProductCategory[] = Array.from(
  new Set([...WOMEN_CATEGORIES, ...MEN_CATEGORIES])
);

export function CatalogPage({
  products,
  filters,
  favorites,
  storeConfig,
  onUpdateFilters,
  onResetFilters,
  onSelectProduct,
  onToggleFavorite,
  onQuickAdd,
  onOpenStoreAdmin,
}: CatalogPageProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) =>
      p.colors.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      })
    );
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [products]);

  const maxCatalogPrice = useMemo(() => {
    return Math.max(220, ...products.map((p) => Math.ceil(p.price / 10) * 10));
  }, [products]);

  const categoryOptions = useMemo(() => {
    if (filters.gender === 'mujer') return WOMEN_CATEGORIES;
    if (filters.gender === 'hombre') return MEN_CATEGORIES;
    return ALL_CATEGORIES;
  }, [filters.gender]);

  const filteredProducts = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    const matched = products.filter((p) => {
      if (filters.gender !== 'todos' && p.gender !== filters.gender) return false;
      if (filters.category !== 'todas') {
        const matchesConjunto =
          filters.category === 'Conjuntos' && p.name.toLowerCase().startsWith('conjunto');
        if (p.category !== filters.category && !matchesConjunto) return false;
      }
      if (filters.discipline !== 'todas' && !p.disciplines.includes(filters.discipline))
        return false;
      if (filters.size !== 'todas' && !p.sizes.includes(filters.size)) return false;
      if (
        filters.color !== 'todos' &&
        !p.colors.some((c) => c.name.toLowerCase().includes(filters.color.toLowerCase()))
      ) {
        return false;
      }
      if (p.price > filters.maxPrice) return false;
      if (filters.onlyNew && !p.isNew) return false;
      if (filters.onlySale && !p.isOnSale) return false;

      if (q) {
        const haystack = [
          p.name,
          p.description,
          p.category,
          p.material,
          p.gender,
          ...p.disciplines,
          ...p.colors.map((c) => c.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...matched];
    switch (filters.sortBy) {
      case 'precio_asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'precio_desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'novedades':
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case 'destacados':
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return sorted;
  }, [products, filters]);

  const pageHeading = useMemo(() => {
    if (filters.onlySale) return 'Ofertas y promociones';
    if (filters.onlyNew) return 'Nueva colección';
    if (filters.gender === 'mujer') return 'Ropa deportiva para Mujer';
    if (filters.gender === 'hombre') return 'Ropa deportiva para Hombre';
    if (filters.discipline !== 'todas') return `Equipamiento para ${filters.discipline}`;
    return 'Catálogo completo';
  }, [filters]);

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.gender !== 'todos' ||
    filters.category !== 'todas' ||
    filters.discipline !== 'todas' ||
    filters.size !== 'todas' ||
    filters.color !== 'todos' ||
    filters.maxPrice < maxCatalogPrice ||
    filters.onlyNew ||
    filters.onlySale;

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* Search inside catalog */}
      <div>
        <label htmlFor="catalog-search" className="block text-xs font-bold text-[#062134] mb-2">
          Buscar prenda
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#526474] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="catalog-search"
            type="search"
            value={filters.search}
            onChange={(e) => onUpdateFilters({ search: e.target.value })}
            placeholder="Legging, polo, running..."
            className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#CBD5DF] bg-white text-sm text-[#062134] placeholder:text-[#8A9AA8] focus:border-[#26B8C1] focus:outline-none"
          />
        </div>
      </div>

      {/* Gender Line */}
      <div>
        <p className="text-xs font-bold text-[#062134] mb-2">Línea</p>
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F4F6F8] rounded-lg border border-[#E5EBF1]">
          {(
            [
              { value: 'todos', label: 'Todos' },
              { value: 'mujer', label: 'Mujer' },
              { value: 'hombre', label: 'Hombre' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() =>
                onUpdateFilters({
                  gender: opt.value,
                  category: 'todas',
                })
              }
              className={`py-2 px-2 rounded-md text-xs font-semibold transition-colors ${
                filters.gender === opt.value
                  ? 'bg-[#062134] text-white'
                  : 'text-[#394D5E] hover:text-[#062134]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick toggles */}
      <div className="space-y-2.5">
        <p className="text-xs font-bold text-[#062134]">Destacados</p>
        <label className="flex items-center gap-2.5 text-sm text-[#394D5E] cursor-pointer">
          <input
            type="checkbox"
            checked={filters.onlyNew}
            onChange={(e) => onUpdateFilters({ onlyNew: e.target.checked })}
            className="w-4 h-4 accent-[#26B8C1]"
          />
          <span>Solo novedades</span>
        </label>
        <label className="flex items-center gap-2.5 text-sm text-[#394D5E] cursor-pointer">
          <input
            type="checkbox"
            checked={filters.onlySale}
            onChange={(e) => onUpdateFilters({ onlySale: e.target.checked })}
            className="w-4 h-4 accent-[#26B8C1]"
          />
          <span>Solo ofertas</span>
        </label>
      </div>

      {/* Category */}
      <div>
        <label htmlFor="filter-category" className="block text-xs font-bold text-[#062134] mb-2">
          Categoría
        </label>
        <select
          id="filter-category"
          value={filters.category}
          onChange={(e) =>
            onUpdateFilters({ category: e.target.value as 'todas' | ProductCategory })
          }
          className="w-full px-3 py-2.5 rounded-lg border border-[#CBD5DF] bg-white text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
        >
          <option value="todas">Todas las categorías</option>
          {categoryOptions.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Discipline */}
      <div>
        <label htmlFor="filter-discipline" className="block text-xs font-bold text-[#062134] mb-2">
          Disciplina deportiva
        </label>
        <select
          id="filter-discipline"
          value={filters.discipline}
          onChange={(e) =>
            onUpdateFilters({
              discipline: e.target.value as CatalogFilters['discipline'],
            })
          }
          className="w-full px-3 py-2.5 rounded-lg border border-[#CBD5DF] bg-white text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
        >
          <option value="todas">Todas las disciplinas</option>
          {ALL_DISCIPLINES.map((d) => (
            <option key={d.name} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {/* Size */}
      <div>
        <p className="text-xs font-bold text-[#062134] mb-2">Talla</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onUpdateFilters({ size: 'todas' })}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
              filters.size === 'todas'
                ? 'bg-[#062134] text-white border-[#062134]'
                : 'bg-white text-[#394D5E] border-[#CBD5DF] hover:border-[#062134]'
            }`}
          >
            Todas
          </button>
          {ALL_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => onUpdateFilters({ size })}
              className={`min-w-[40px] px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                filters.size === size
                  ? 'bg-[#062134] text-white border-[#062134]'
                  : 'bg-white text-[#394D5E] border-[#CBD5DF] hover:border-[#062134]'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <p className="text-xs font-bold text-[#062134] mb-2">Color</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onUpdateFilters({ color: 'todos' })}
            className={`px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
              filters.color === 'todos'
                ? 'bg-[#062134] text-white border-[#062134]'
                : 'bg-white text-[#394D5E] border-[#CBD5DF] hover:border-[#062134]'
            }`}
          >
            Todos
          </button>
          {availableColors.map((c) => {
            const active = filters.color === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => onUpdateFilters({ color: active ? 'todos' : c.name })}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[#E9F8F9] text-[#062134] border-[#26B8C1]'
                    : 'bg-white text-[#394D5E] border-[#CBD5DF] hover:border-[#062134]'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-[#CBD5DF] shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Max Price Range */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold text-[#062134] mb-2">
          <label htmlFor="filter-price">Precio máximo</label>
          <span className="text-[#1E98A0] tabular-nums">{formatPEN(filters.maxPrice)}</span>
        </div>
        <input
          id="filter-price"
          type="range"
          min={60}
          max={maxCatalogPrice}
          step={5}
          value={Math.min(filters.maxPrice, maxCatalogPrice)}
          onChange={(e) => onUpdateFilters({ maxPrice: Number(e.target.value) })}
          className="w-full accent-[#26B8C1]"
        />
        <div className="flex justify-between text-[11px] text-[#526474] mt-1 tabular-nums">
          <span>S/ 60.00</span>
          <span>{formatPEN(maxCatalogPrice)}</span>
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onResetFilters}
          className="w-full py-2.5 px-4 rounded-lg border border-[#CBD5DF] text-xs font-semibold text-[#062134] hover:bg-[#F4F6F8] inline-flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Limpiar filtros</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Top Header Strip */}
      <div className="bg-[#F4F6F8] border-b border-[#E5EBF1]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#26B8C1] tracking-wider uppercase mb-1.5">
                Tienda Online · Soles Peruanos (S/)
              </p>
              <h1 className="text-[26px] sm:text-[34px] font-bold text-[#062134] tracking-tight">
                {pageHeading}
              </h1>
              <p className="text-[13.5px] text-[#526474] mt-1.5 max-w-2xl">
                Explora nuestras líneas deportivas para mujer y hombre diseñadas con comodidad,
                funcionalidad y estilo para cada disciplina.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenStoreAdmin}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#CBD5DF] text-xs font-semibold text-[#062134] hover:border-[#26B8C1] hover:text-[#1E98A0] transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
            >
              <Settings2 className="w-4 h-4 text-[#26B8C1]" />
              <span>Editar catálogo y promociones</span>
            </button>
          </div>

          {/* Configurable Offers Promo Box when viewing Ofertas */}
          {filters.onlySale && storeConfig.firstPurchasePromoEnabled && (
            <div className="mt-6 p-4 sm:p-5 rounded-xl bg-[#062134] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#26B8C1] mb-0.5">
                  Promoción de primera compra activa
                </p>
                <p className="text-sm text-white/90">
                  Aplica el código{' '}
                  <strong className="text-white">{storeConfig.firstPurchasePromoCode}</strong> en tu
                  carrito para obtener {storeConfig.firstPurchasePromoPercent}% de descuento
                  adicional (configurable por el administrador).
                </p>
              </div>
              <span className="text-xs text-white/75 whitespace-nowrap">
                Descuentos editables
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Toolbar Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E5EBF1]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F4F6F8] border border-[#CBD5DF] text-xs font-semibold text-[#062134]"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#26B8C1]" />
              <span>Filtros</span>
            </button>
            <p className="text-sm text-[#526474] tabular-nums">
              Mostrando <strong className="text-[#062134]">{filteredProducts.length}</strong> de{' '}
              {products.length} prendas
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="catalog-sort" className="text-xs font-semibold text-[#526474]">
              Ordenar por
            </label>
            <select
              id="catalog-sort"
              value={filters.sortBy}
              onChange={(e) =>
                onUpdateFilters({ sortBy: e.target.value as CatalogFilters['sortBy'] })
              }
              className="px-3 py-2 rounded-lg border border-[#CBD5DF] bg-white text-xs sm:text-sm font-medium text-[#062134] focus:border-[#26B8C1] focus:outline-none"
            >
              <option value="destacados">Destacados</option>
              <option value="novedades">Novedades primero</option>
              <option value="precio_asc">Precio: menor a mayor</option>
              <option value="precio_desc">Precio: mayor a menor</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 p-5 rounded-xl bg-white border border-[#E5EBF1]">
            {renderFilterControls()}
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="py-16 px-6 text-center rounded-2xl bg-[#F4F6F8] border border-[#E5EBF1]">
                <p className="text-lg font-bold text-[#062134] mb-2">
                  No encontramos prendas con esos filtros
                </p>
                <p className="text-sm text-[#526474] mb-6 max-w-md mx-auto">
                  Prueba ampliando el rango de precio o quitando alguno de los filtros activos para
                  ver más opciones del catálogo.
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="px-5 py-2.5 rounded-lg bg-[#062134] text-white text-sm font-semibold hover:bg-[#26B8C1] hover:text-[#062134] transition-colors"
                >
                  Restablecer filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite={favorites.includes(product.id)}
                    onSelectProduct={onSelectProduct}
                    onToggleFavorite={onToggleFavorite}
                    onQuickAdd={onQuickAdd}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#062134]/50 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-full max-w-sm bg-white h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E5EBF1]">
              <h2 className="text-base font-bold text-[#062134]">Filtrar catálogo</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Cerrar filtros"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderFilterControls()}
            <div className="mt-6 pt-4 border-t border-[#E5EBF1]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3 rounded-lg bg-[#26B8C1] text-[#062134] font-bold text-sm"
              >
                Ver {filteredProducts.length} resultados
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
