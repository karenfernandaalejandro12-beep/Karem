import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { BlogPage } from './components/BlogPage';
import { CartDrawer } from './components/CartDrawer';
import { CatalogPage } from './components/CatalogPage';
import { CheckoutPage } from './components/CheckoutPage';
import { ContactPage } from './components/ContactPage';
import { DisciplinesAndGuidesPage } from './components/DisciplinesAndGuidesPage';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import {
  FavoritesDrawer,
  Footer,
  SearchModal,
  StoreAdminDrawer,
} from './components/Overlays';
import { ProductDetailPage } from './components/ProductDetailPage';
import { DEFAULT_STORE_CONFIG, INITIAL_DEMO_PRODUCTS } from './data/products';
import {
  CartItem,
  CatalogFilters,
  Product,
  RoutePage,
  SizeOption,
  StoreConfig,
} from './types/store';
import { buildWhatsAppUrl } from './utils/format';

const STORAGE_KEYS = {
  cart: 'fitness_active_cart_v1',
  favorites: 'fitness_active_favorites_v1',
  products: 'fitness_active_products_v5',
  config: 'fitness_active_config_v1',
} as const;

const DEFAULT_FILTERS: CatalogFilters = {
  search: '',
  gender: 'todos',
  category: 'todas',
  discipline: 'todas',
  size: 'todas',
  color: 'todos',
  maxPrice: 220,
  onlyNew: false,
  onlySale: false,
  sortBy: 'destacados',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(() =>
    readStorage<Product[]>(STORAGE_KEYS.products, INITIAL_DEMO_PRODUCTS)
  );
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(() => ({
    ...DEFAULT_STORE_CONFIG,
    ...readStorage<Partial<StoreConfig>>(STORAGE_KEYS.config, {}),
  }));
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, [])
  );

  // Routing & Navigation State
  const [currentPage, setCurrentPage] = useState<RoutePage>('inicio');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [filters, setFilters] = useState<CatalogFilters>(DEFAULT_FILTERS);
  const [contactLegalTab, setContactLegalTab] = useState<
    'faq' | 'privacidad' | 'cambios' | 'reclamaciones'
  >('faq');

  // Overlays & Drawers
  const [searchOpen, setSearchOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  // Promo code state
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  // Subtle feedback toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // Ignore storage errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(storeConfig));
    } catch {
      // Ignore storage errors
    }
  }, [storeConfig]);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) || null,
    [products, selectedProductId]
  );

  // Dynamic SEO Document Title & URL Hash Sync
  useEffect(() => {
    let title = 'FITNESS & ACTIVE | Ropa Deportiva en Lima y Callao – Viste tu Mejor Versión';
    let hash = '#inicio';

    if (currentPage === 'catalogo') {
      if (filters.onlySale) {
        title = 'Ofertas en Ropa Deportiva | FITNESS & ACTIVE';
        hash = '#ofertas';
      } else if (filters.onlyNew) {
        title = 'Nueva Colección Deportiva | FITNESS & ACTIVE';
        hash = '#novedades';
      } else if (filters.gender === 'mujer') {
        title = 'Ropa Deportiva para Mujer | FITNESS & ACTIVE';
        hash = '#mujer';
      } else if (filters.gender === 'hombre') {
        title = 'Ropa Deportiva para Hombre | FITNESS & ACTIVE';
        hash = '#hombre';
      } else {
        title = 'Catálogo Deportivo | FITNESS & ACTIVE';
        hash = '#catalogo';
      }
    } else if (currentPage === 'producto' && selectedProduct) {
      title = `${selectedProduct.name} | FITNESS & ACTIVE`;
      hash = `#producto/${selectedProduct.slug}`;
    } else if (currentPage === 'disciplinas') {
      title = 'Disciplinas y Guía Deportiva | FITNESS & ACTIVE';
      hash = '#disciplinas';
    } else if (currentPage === 'blog') {
      title = 'Blog y Consejos Deportivos | FITNESS & ACTIVE';
      hash = '#blog-y-consejos';
    } else if (currentPage === 'nosotros') {
      title = 'Nosotros | FITNESS & ACTIVE';
      hash = '#nosotros';
    } else if (currentPage === 'contacto') {
      title = 'Contacto y Atención al Cliente | FITNESS & ACTIVE';
      hash = '#contacto';
    } else if (currentPage === 'pedido') {
      title = 'Finalizar Pedido | FITNESS & ACTIVE';
      hash = '#pedido';
    }

    document.title = title;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }
  }, [currentPage, filters, selectedProduct]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: RoutePage, filterOverrides?: Partial<CatalogFilters>) => {
    if (filterOverrides) {
      setFilters((prev) => ({ ...prev, ...filterOverrides }));
    }
    setCurrentPage(page);
    if (page !== 'producto') setSelectedProductId(null);
    scrollToTop();
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setCurrentPage('producto');
    scrollToTop();
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Prenda quitada de favoritos' : 'Prenda guardada en favoritos');
      return next;
    });
  };

  const handleAddToCart = (
    product: Product,
    size: SizeOption,
    colorName: string,
    colorHex: string,
    quantity: number,
    openCartDrawer = false
  ) => {
    const key = `${product.id}__${size}__${colorName}`;
    const cover = product.gallery[0];

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          gender: product.gender,
          price: product.price,
          size,
          color: colorName,
          colorHex,
          quantity,
          imageUrl: cover?.url || '',
          imagePositionClass: cover?.positionClass,
        },
      ];
    });

    if (openCartDrawer) {
      setCartOpen(true);
    } else {
      showToast(`"${product.name}" agregado al carrito`);
    }
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    const defaultColor = product.colors[0];
    handleAddToCart(product, defaultSize, defaultColor.name, defaultColor.hex, 1, true);
  };

  const handleBuyNow = (
    product: Product,
    size: SizeOption,
    colorName: string,
    colorHex: string,
    quantity: number
  ) => {
    handleAddToCart(product, size, colorName, colorHex, quantity, false);
    setCurrentPage('pedido');
    scrollToTop();
  };

  const handleUpdateCartQty = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: Math.min(20, quantity) } : item))
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleApplyPromo = () => {
    const entered = promoCodeInput.trim().toUpperCase();
    const expected = storeConfig.firstPurchasePromoCode.trim().toUpperCase();
    if (entered && entered === expected && storeConfig.firstPurchasePromoEnabled) {
      setPromoApplied(true);
      setPromoError('');
      setPromoCodeInput('');
    } else {
      setPromoError(`Código no válido. Usa ${storeConfig.firstPurchasePromoCode} si está activo.`);
    }
  };

  const handleUpdateProduct = (productId: string, patch: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, ...patch } : p)));
    // Keep cart prices synchronized if a demo product price was edited
    if (typeof patch.price === 'number') {
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId ? { ...item, price: patch.price! } : item
        )
      );
    }
  };

  const handleResetDefaults = () => {
    setProducts(INITIAL_DEMO_PRODUCTS);
    setStoreConfig(DEFAULT_STORE_CONFIG);
    showToast('Catálogo demostrativo y configuración restaurados');
  };

  const handleOpenLegal = (tab: 'faq' | 'privacidad' | 'cambios' | 'reclamaciones') => {
    setContactLegalTab(tab);
    setCurrentPage('contacto');
    setTimeout(() => {
      document.getElementById('centro-legal')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const activeNavKey = useMemo(() => {
    if (currentPage === 'inicio') return 'inicio';
    if (currentPage === 'disciplinas') return 'disciplinas';
    if (currentPage === 'blog') return 'blog';
    if (currentPage === 'nosotros') return 'nosotros';
    if (currentPage === 'contacto') return 'contacto';
    if (currentPage === 'catalogo') {
      if (filters.onlySale) return 'ofertas';
      if (filters.onlyNew) return 'novedades';
      if (filters.gender === 'mujer') return 'mujer';
      if (filters.gender === 'hombre') return 'hombre';
    }
    return '';
  }, [currentPage, filters]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const directWhatsAppHref = buildWhatsAppUrl(
    storeConfig.whatsappNumber,
    'Hola FITNESS & ACTIVE, quisiera recibir asesoría sobre sus prendas deportivas.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#062134]">
      <Header
        currentPage={currentPage}
        activeNavKey={activeNavKey}
        cartCount={cartCount}
        favoritesCount={favorites.length}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'inicio' && (
          <HomePage
            products={products}
            favorites={favorites}
            storeConfig={storeConfig}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onToggleFavorite={handleToggleFavorite}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentPage === 'catalogo' && (
          <CatalogPage
            products={products}
            filters={filters}
            favorites={favorites}
            storeConfig={storeConfig}
            onUpdateFilters={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
            onSelectProduct={handleSelectProduct}
            onToggleFavorite={handleToggleFavorite}
            onQuickAdd={handleQuickAdd}
            onOpenStoreAdmin={() => setAdminOpen(true)}
          />
        )}

        {currentPage === 'producto' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            allProducts={products}
            favorites={favorites}
            storeConfig={storeConfig}
            onBackToCatalog={() => handleNavigate('catalogo')}
            onSelectProduct={handleSelectProduct}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onOpenStoreAdmin={() => setAdminOpen(true)}
          />
        )}

        {currentPage === 'disciplinas' && (
          <DisciplinesAndGuidesPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'blog' && <BlogPage onNavigate={handleNavigate} />}

        {currentPage === 'nosotros' && <AboutPage onNavigate={handleNavigate} />}

        {currentPage === 'contacto' && (
          <ContactPage
            key={contactLegalTab}
            storeConfig={storeConfig}
            initialLegalTab={contactLegalTab}
            onOpenStoreAdmin={() => setAdminOpen(true)}
          />
        )}

        {currentPage === 'pedido' && (
          <CheckoutPage
            items={cart}
            storeConfig={storeConfig}
            promoApplied={promoApplied}
            onBackToCatalog={() => handleNavigate('catalogo')}
            onOpenCart={() => setCartOpen(true)}
            onOpenStoreAdmin={() => setAdminOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={handleOpenLegal}
        onOpenStoreAdmin={() => setAdminOpen(true)}
      />

      {/* Compact Accessible WhatsApp Business Floating Button */}
      <div className="fixed bottom-5 right-5 z-30">
        {directWhatsAppHref ? (
          <a
            href={directWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Consultar por WhatsApp Business"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#062134] text-white shadow-lg border border-[#26B8C1]/60 hover:bg-[#26B8C1] hover:text-[#062134] transition-colors text-xs font-bold"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">WhatsApp Business</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            aria-label="Configurar consulta por WhatsApp Business"
            title="Configurar número oficial de WhatsApp Business"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#062134] text-white shadow-lg border border-[#26B8C1]/60 hover:bg-[#26B8C1] hover:text-[#062134] transition-colors text-xs font-bold"
          >
            <MessageCircle className="w-4 h-4 shrink-0 text-[#26B8C1]" />
            <span className="hidden sm:inline">WhatsApp Business</span>
          </button>
        )}
      </div>

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-xl bg-[#062134] text-white text-xs sm:text-sm font-medium shadow-xl border border-[#26B8C1]/40 flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-[#26B8C1] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Drawers & Modals */}
      <SearchModal
        open={searchOpen}
        products={products}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
        onSearchInCatalog={(query) =>
          handleNavigate('catalogo', {
            ...DEFAULT_FILTERS,
            search: query,
          })
        }
      />

      <FavoritesDrawer
        open={favoritesOpen}
        products={products}
        favoriteIds={favorites}
        onClose={() => setFavoritesOpen(false)}
        onSelectProduct={handleSelectProduct}
        onToggleFavorite={handleToggleFavorite}
        onQuickAdd={handleQuickAdd}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        storeConfig={storeConfig}
        promoCodeInput={promoCodeInput}
        promoApplied={promoApplied}
        promoError={promoError}
        onChangePromoInput={(val) => {
          setPromoCodeInput(val);
          if (promoError) setPromoError('');
        }}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={() => setPromoApplied(false)}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onContinueShopping={() => {
          setCartOpen(false);
          handleNavigate('catalogo');
        }}
        onProceedToOrder={() => {
          setCartOpen(false);
          handleNavigate('pedido');
        }}
      />

      <StoreAdminDrawer
        open={adminOpen}
        products={products}
        storeConfig={storeConfig}
        onClose={() => setAdminOpen(false)}
        onUpdateConfig={setStoreConfig}
        onUpdateProduct={handleUpdateProduct}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
