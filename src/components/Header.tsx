import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/products';
import { CatalogFilters, RoutePage } from '../types/store';

interface HeaderProps {
  currentPage: RoutePage;
  activeNavKey: string;
  cartCount: number;
  favoritesCount: number;
  onNavigate: (page: RoutePage, filterOverrides?: Partial<CatalogFilters>) => void;
  onOpenSearch: () => void;
  onOpenFavorites: () => void;
  onOpenCart: () => void;
}

interface NavItem {
  key: string;
  label: string;
  page: RoutePage;
  filters?: Partial<CatalogFilters>;
}

const NAV_ITEMS: NavItem[] = [
  { key: 'inicio', label: 'Inicio', page: 'inicio' },
  {
    key: 'mujer',
    label: 'Mujer',
    page: 'catalogo',
    filters: {
      gender: 'mujer',
      category: 'todas',
      discipline: 'todas',
      onlyNew: false,
      onlySale: false,
    },
  },
  {
    key: 'hombre',
    label: 'Hombre',
    page: 'catalogo',
    filters: {
      gender: 'hombre',
      category: 'todas',
      discipline: 'todas',
      onlyNew: false,
      onlySale: false,
    },
  },
  { key: 'disciplinas', label: 'Disciplinas', page: 'disciplinas' },
  {
    key: 'novedades',
    label: 'Novedades',
    page: 'catalogo',
    filters: {
      gender: 'todos',
      category: 'todas',
      discipline: 'todas',
      onlyNew: true,
      onlySale: false,
      sortBy: 'novedades',
    },
  },
  {
    key: 'ofertas',
    label: 'Ofertas',
    page: 'catalogo',
    filters: {
      gender: 'todos',
      category: 'todas',
      discipline: 'todas',
      onlyNew: false,
      onlySale: true,
    },
  },
  { key: 'blog', label: 'Blog y Consejos', page: 'blog' },
  { key: 'nosotros', label: 'Nosotros', page: 'nosotros' },
  { key: 'contacto', label: 'Contacto', page: 'contacto' },
];

export function Header({
  activeNavKey,
  cartCount,
  favoritesCount,
  onNavigate,
  onOpenSearch,
  onOpenFavorites,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (item: NavItem) => {
    setMobileMenuOpen(false);
    onNavigate(item.page, item.filters);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5EBF1]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Official Imagotipo (preserved proportions and colors) */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigate('inicio');
          }}
          aria-label="Ir al inicio de FITNESS & ACTIVE"
          className="flex items-center shrink-0 focus-visible:outline-2 rounded-md"
        >
          <img
            src={BRAND_ASSETS.logo}
            alt="FITNESS & ACTIVE — Viste tu mejor versión"
            className="h-11 sm:h-12 lg:h-14 w-auto object-contain"
          />
        </button>

        {/* Center: Primary Single-Line Navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden xl:flex items-center justify-center gap-5 text-[13px] font-medium text-[#062134]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNavKey === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#062134] font-semibold'
                    : 'text-[#394D5E] hover:text-[#062134]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#26B8C1] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Tablet Condensed Navigation (lg to xl) */}
        <nav
          aria-label="Navegación principal compacta"
          className="hidden lg:flex xl:hidden items-center justify-center gap-3 text-[12px] font-medium text-[#062134]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNavKey === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#062134] font-semibold'
                    : 'text-[#394D5E] hover:text-[#062134]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#26B8C1] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right: Search, Favorites, Cart & Mobile Toggle */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Buscar productos"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8] hover:text-[#26B8C1] transition-colors"
          >
            <Search className="w-5 h-5" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={onOpenFavorites}
            aria-label={`Favoritos (${favoritesCount})`}
            className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8] hover:text-[#26B8C1] transition-colors"
          >
            <Heart className="w-5 h-5" strokeWidth={1.8} />
            {favoritesCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#26B8C1] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Carrito de compras (${cartCount} prendas)`}
            className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8] hover:text-[#26B8C1] transition-colors"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#062134] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.9} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.9} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5EBF1] px-4 py-4 shadow-lg">
          <nav aria-label="Navegación móvil" className="flex flex-col divide-y divide-[#EFF3F7]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNavKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`py-3.5 px-2 text-left text-[15px] flex items-center justify-between transition-colors ${
                    isActive
                      ? 'text-[#26B8C1] font-semibold'
                      : 'text-[#062134] font-medium hover:text-[#26B8C1]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-[#26B8C1]">Actual</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
