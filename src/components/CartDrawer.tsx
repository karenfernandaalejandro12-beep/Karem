import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { CartItem, StoreConfig } from '../types/store';
import { formatPEN } from '../utils/format';
import { BrandImage } from './BrandImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  storeConfig: StoreConfig;
  promoCodeInput: string;
  promoApplied: boolean;
  promoError: string;
  onChangePromoInput: (value: string) => void;
  onApplyPromo: () => void;
  onRemovePromo: () => void;
  onClose: () => void;
  onUpdateQuantity: (key: string, quantity: number) => void;
  onRemoveItem: (key: string) => void;
  onContinueShopping: () => void;
  onProceedToOrder: () => void;
}

export function CartDrawer({
  open,
  items,
  storeConfig,
  promoCodeInput,
  promoApplied,
  promoError,
  onChangePromoInput,
  onApplyPromo,
  onRemovePromo,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onContinueShopping,
  onProceedToOrder,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount =
    promoApplied && storeConfig.firstPurchasePromoEnabled
      ? (subtotal * storeConfig.firstPurchasePromoPercent) / 100
      : 0;
  const total = Math.max(0, subtotal - discountAmount);
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-[#062134]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E5EBF1] flex items-center justify-between">
          <div>
            <h2 id="cart-drawer-title" className="text-base font-bold text-[#062134]">
              Carrito de compras
            </h2>
            <p className="text-xs text-[#526474] tabular-nums">
              {totalUnits} {totalUnits === 1 ? 'prenda seleccionada' : 'prendas seleccionadas'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#F4F6F8] flex items-center justify-center text-[#26B8C1] mb-4">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.8} />
              </div>
              <p className="text-base font-bold text-[#062134] mb-1.5">Tu carrito está vacío</p>
              <p className="text-sm text-[#526474] max-w-xs mb-6">
                Explora nuestras líneas de ropa deportiva para mujer y hombre y agrega tus prendas
                favoritas.
              </p>
              <button
                type="button"
                onClick={onContinueShopping}
                className="px-5 py-3 rounded-lg bg-[#062134] text-white text-sm font-semibold hover:bg-[#26B8C1] hover:text-[#062134] transition-colors"
              >
                Explorar catálogo
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#EFF3F7]">
              {items.map((item) => (
                <li key={item.key} className="py-4 flex gap-3.5">
                  <div className="w-20 h-24 rounded-lg overflow-hidden bg-[#F4F6F8] border border-[#E5EBF1] shrink-0">
                    <BrandImage
                      src={item.imageUrl}
                      alt={item.name}
                      className={`w-full h-full object-cover ${
                        item.imagePositionClass || 'object-top'
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#062134] leading-snug line-clamp-2">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Eliminar ${item.name}`}
                        className="p-1.5 text-[#7A8A99] hover:text-[#B42318] transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#526474] mt-1">
                      <span>Talla {item.size}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 truncate">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-[#CBD5DF] shrink-0"
                          style={{ backgroundColor: item.colorHex }}
                        />
                        {item.color}
                      </span>
                    </div>

                    <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-[#CBD5DF] rounded-md overflow-hidden">
                        <button
                          type="button"
                          aria-label={`Disminuir cantidad de ${item.name}`}
                          onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-[#062134] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Aumentar cantidad de ${item.name}`}
                          onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#062134] hover:bg-[#F4F6F8]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <p className="text-sm font-bold text-[#062134]">
                          {formatPEN(item.price * item.quantity)}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-[11px] text-[#526474]">
                            {formatPEN(item.price)} c/u
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & Actions */}
        {items.length > 0 && (
          <div className="p-5 border-t border-[#E5EBF1] bg-[#F4F6F8] space-y-4">
            {/* Optional Configurable First Purchase Code */}
            {storeConfig.firstPurchasePromoEnabled && (
              <div>
                {promoApplied ? (
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#E9F8F9] border border-[#26B8C1]/40 text-xs text-[#062134]">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Tag className="w-3.5 h-3.5 text-[#1E98A0]" />
                      Código {storeConfig.firstPurchasePromoCode} (-
                      {storeConfig.firstPurchasePromoPercent}%)
                    </span>
                    <button
                      type="button"
                      onClick={onRemovePromo}
                      className="text-xs font-semibold text-[#526474] hover:text-[#062134] underline"
                    >
                      Quitar
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoCodeInput}
                        onChange={(e) => onChangePromoInput(e.target.value)}
                        placeholder={`Código promo (ej. ${storeConfig.firstPurchasePromoCode})`}
                        className="flex-1 px-3 py-2 rounded-lg border border-[#CBD5DF] bg-white text-xs text-[#062134] placeholder:text-[#8A9AA8] focus:border-[#26B8C1] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={onApplyPromo}
                        className="px-3.5 py-2 rounded-lg bg-white border border-[#062134] text-xs font-semibold text-[#062134] hover:bg-[#062134] hover:text-white transition-colors whitespace-nowrap"
                      >
                        Aplicar
                      </button>
                    </div>
                    {promoError && <p className="text-[11.5px] text-[#B42318]">{promoError}</p>}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-1.5 text-sm tabular-nums">
              <div className="flex justify-between text-[#526474]">
                <span>Subtotal</span>
                <span className="font-medium text-[#062134]">{formatPEN(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#1E98A0]">
                  <span>Descuento promocional</span>
                  <span className="font-semibold">-{formatPEN(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#062134] pt-2 border-t border-[#DDE3EA]">
                <span>Total estimado</span>
                <span>{formatPEN(total)}</span>
              </div>
              <p className="text-[11.5px] text-[#526474]">
                La modalidad de entrega y costos asociados se coordinan directamente al confirmar el
                pedido.
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onProceedToOrder}
                className="w-full py-3.5 px-5 rounded-lg bg-[#26B8C1] text-[#062134] font-bold text-sm tracking-wide hover:bg-[#062134] hover:text-white transition-colors"
              >
                Iniciar pedido
              </button>
              <button
                type="button"
                onClick={onContinueShopping}
                className="w-full py-2.5 px-4 rounded-lg bg-white border border-[#CBD5DF] text-xs font-semibold text-[#062134] hover:border-[#062134] transition-colors"
              >
                Seguir comprando
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
