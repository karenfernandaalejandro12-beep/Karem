import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  CreditCard,
  Info,
  MessageCircle,
  Settings2,
  Smartphone,
} from 'lucide-react';
import { LIMA_CALLAO_DISTRICTS } from '../data/products';
import { CartItem, StoreConfig } from '../types/store';
import { buildWhatsAppUrl, formatPEN } from '../utils/format';
import { BrandImage } from './BrandImage';

interface CheckoutPageProps {
  items: CartItem[];
  storeConfig: StoreConfig;
  promoApplied: boolean;
  onBackToCatalog: () => void;
  onOpenCart: () => void;
  onOpenStoreAdmin: () => void;
}

export function CheckoutPage({
  items,
  storeConfig,
  promoApplied,
  onBackToCatalog,
  onOpenCart,
  onOpenStoreAdmin,
}: CheckoutPageProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [district, setDistrict] = useState('Callao (Cercado)');
  const [deliveryMode, setDeliveryMode] = useState<'coordinar' | 'recojo' | 'envio'>('coordinar');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderPrepared, setOrderPrepared] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount =
    promoApplied && storeConfig.firstPurchasePromoEnabled
      ? (subtotal * storeConfig.firstPurchasePromoPercent) / 100
      : 0;
  const total = Math.max(0, subtotal - discountAmount);

  const deliveryLabel =
    deliveryMode === 'recojo'
      ? 'Recojo en tienda (Callao — dirección por confirmar)'
      : deliveryMode === 'envio'
      ? `Envío a domicilio (${district})`
      : `Por coordinar vía WhatsApp (${district})`;

  const buildOrderMessage = () => {
    const lines = [
      'Hola FITNESS & ACTIVE, deseo solicitar el siguiente pedido:',
      '',
      `*Cliente:* ${customerName.trim() || 'Por indicar'}`,
      `*Teléfono de contacto:* ${customerPhone.trim() || 'Por indicar'}`,
      customerEmail.trim() ? `*Correo:* ${customerEmail.trim()}` : null,
      `*Zona / Distrito:* ${district}`,
      `*Modalidad de entrega:* ${deliveryLabel}`,
      '',
      '*Detalle de prendas:*',
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} | Talla: ${item.size} | Color: ${item.color} | Cant.: ${
            item.quantity
          } | ${formatPEN(item.price * item.quantity)}`
      ),
      '',
      `*Subtotal:* ${formatPEN(subtotal)}`,
      discountAmount > 0
        ? `*Descuento (${storeConfig.firstPurchasePromoCode}):* -${formatPEN(discountAmount)}`
        : null,
      `*Total estimado:* ${formatPEN(total)}`,
      notes.trim() ? `\n*Notas adicionales:* ${notes.trim()}` : null,
      '',
      'Quedo atento(a) para confirmar disponibilidad, entrega y método de pago.',
    ].filter(Boolean);

    return lines.join('\n');
  };

  const orderMessage = buildOrderMessage();
  const whatsAppHref = buildWhatsAppUrl(storeConfig.whatsappNumber, orderMessage);

  const handlePrepareOrder = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (customerName.trim().length < 3) {
      nextErrors.name = 'Ingresa tu nombre completo.';
    }
    if (customerPhone.replace(/\D/g, '').length < 9) {
      nextErrors.phone = 'Ingresa un número de teléfono o WhatsApp válido (mín. 9 dígitos).';
    }
    if (customerEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      nextErrors.email = 'El formato del correo electrónico no es válido.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setOrderPrepared(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#062134] mb-3">
          No tienes prendas en tu pedido
        </h1>
        <p className="text-sm text-[#526474] mb-6">
          Agrega al menos una prenda al carrito para preparar el resumen de tu solicitud.
        </p>
        <button
          type="button"
          onClick={onBackToCatalog}
          className="px-6 py-3 rounded-lg bg-[#062134] text-white text-sm font-semibold hover:bg-[#26B8C1] hover:text-[#062134] transition-colors"
        >
          Ir al catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F6F8] min-h-[80vh] py-8 sm:py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-7">
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#062134] hover:text-[#26B8C1] mb-3"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Seguir explorando</span>
          </button>
          <h1 className="text-[26px] sm:text-[32px] font-bold text-[#062134]">
            Finalizar solicitud de pedido
          </h1>
          <p className="text-sm text-[#526474] mt-1">
            Completa tus datos para generar el resumen de pedido y coordinarlo directamente por
            WhatsApp Business. No se realiza ningún cobro automático en esta pantalla.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Customer Form + Future Payments Info */}
          <div className="lg:col-span-7 space-y-6">
            <form
              onSubmit={handlePrepareOrder}
              noValidate
              className="bg-white rounded-2xl border border-[#E5EBF1] p-6 sm:p-7 space-y-5"
            >
              <h2 className="text-base font-bold text-[#062134] pb-3 border-b border-[#EFF3F7]">
                1. Datos del cliente y contacto
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-bold text-[#062134] mb-1.5"
                  >
                    Nombre completo *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setOrderPrepared(false);
                    }}
                    placeholder="Ej. Camila Torres Mendoza"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs text-[#B42318] mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-bold text-[#062134] mb-1.5"
                  >
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      setOrderPrepared(false);
                    }}
                    placeholder="Ej. 987 654 321"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="text-xs text-[#B42318] mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-bold text-[#062134] mb-1.5"
                  >
                    Correo electrónico (opcional)
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => {
                      setCustomerEmail(e.target.value);
                      setOrderPrepared(false);
                    }}
                    placeholder="correo@ejemplo.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="text-xs text-[#B42318] mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-district"
                    className="block text-xs font-bold text-[#062134] mb-1.5"
                  >
                    Distrito (Lima Metropolitana / Callao)
                  </label>
                  <select
                    id="checkout-district"
                    value={district}
                    onChange={(e) => {
                      setDistrict(e.target.value);
                      setOrderPrepared(false);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] bg-white text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
                  >
                    {LIMA_CALLAO_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="checkout-delivery"
                    className="block text-xs font-bold text-[#062134] mb-1.5"
                  >
                    Modalidad de entrega
                  </label>
                  <select
                    id="checkout-delivery"
                    value={deliveryMode}
                    onChange={(e) => {
                      setDeliveryMode(e.target.value as 'coordinar' | 'recojo' | 'envio');
                      setOrderPrepared(false);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] bg-white text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
                  >
                    <option value="coordinar">Coordinar modalidad por WhatsApp</option>
                    {storeConfig.deliveryOptionsConfigured && (
                      <>
                        <option value="recojo">Recojo en tienda (Callao)</option>
                        <option value="envio">Envío en Lima Metropolitana y Callao</option>
                      </>
                    )}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-notes"
                    className="block text-xs font-bold text-[#062134] mb-1.5"
                  >
                    Comentarios o consultas sobre tu pedido (opcional)
                  </label>
                  <textarea
                    id="checkout-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      setOrderPrepared(false);
                    }}
                    placeholder="Indica horarios preferidos de contacto o dudas sobre tallas."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-lg bg-[#062134] text-white font-bold text-sm hover:bg-[#26B8C1] hover:text-[#062134] transition-colors"
              >
                Generar resumen de pedido para WhatsApp Business
              </button>
            </form>

            {/* Prepared Future Payment Methods UI (Explicitly non-simulated) */}
            <div className="bg-white rounded-2xl border border-[#E5EBF1] p-6 sm:p-7 space-y-4">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#EFF3F7]">
                <div>
                  <h2 className="text-base font-bold text-[#062134]">
                    2. Medios de pago preparados
                  </h2>
                  <p className="text-xs text-[#526474] mt-0.5">
                    Interfaz lista para integración segura con pasarelas peruanas. Actualmente los
                    pedidos se coordinan mediante WhatsApp Business sin simular cobros en línea.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    name: 'Yape',
                    detail: 'Pago móvil QR · Integración en preparación',
                    icon: Smartphone,
                  },
                  {
                    name: 'Plin',
                    detail: 'Transferencia inmediata · Integración en preparación',
                    icon: Smartphone,
                  },
                  {
                    name: 'Tarjetas bancarias',
                    detail: 'Visa / Mastercard · Pasarela en preparación',
                    icon: CreditCard,
                  },
                ].map((method) => {
                  const Icon = method.icon;
                  return (
                    <div
                      key={method.name}
                      className="p-4 rounded-xl bg-[#F4F6F8] border border-[#DDE3EA] opacity-85"
                    >
                      <Icon className="w-5 h-5 text-[#26B8C1] mb-2" strokeWidth={1.8} />
                      <p className="text-sm font-bold text-[#062134]">{method.name}</p>
                      <p className="text-[11.5px] text-[#526474] mt-1 leading-snug">
                        {method.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Itemized Summary & WhatsApp Action */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-[#E5EBF1] p-6">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#EFF3F7]">
                <h2 className="text-base font-bold text-[#062134]">Resumen de tu pedido</h2>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="text-xs font-semibold text-[#1E98A0] hover:text-[#062134] underline"
                >
                  Editar carrito
                </button>
              </div>

              <ul className="divide-y divide-[#EFF3F7] mb-4 max-h-72 overflow-y-auto pr-1">
                {items.map((item) => (
                  <li key={item.key} className="py-3 flex gap-3 items-center">
                    <div className="w-14 h-16 rounded-md overflow-hidden bg-[#F4F6F8] shrink-0">
                      <BrandImage
                        src={item.imageUrl}
                        alt={item.name}
                        className={`w-full h-full object-cover ${
                          item.imagePositionClass || 'object-top'
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#062134] truncate">{item.name}</p>
                      <p className="text-[11.5px] text-[#526474]">
                        Talla {item.size} · {item.color} · x{item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#062134] tabular-nums shrink-0">
                      {formatPEN(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2 pt-3 border-t border-[#E5EBF1] text-sm tabular-nums">
                <div className="flex justify-between text-[#526474]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#062134]">{formatPEN(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#1E98A0]">
                    <span>Descuento ({storeConfig.firstPurchasePromoCode})</span>
                    <span className="font-semibold">-{formatPEN(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-extrabold text-[#062134] pt-2 border-t border-[#EFF3F7]">
                  <span>Total referencial</span>
                  <span>{formatPEN(total)}</span>
                </div>
              </div>
            </div>

            {/* Generated WhatsApp Order Box */}
            <div className="bg-white rounded-2xl border border-[#26B8C1]/50 p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#062134]">
                <MessageCircle className="w-5 h-5 text-[#26B8C1]" />
                <h3 className="text-sm font-bold">Envío de pedido por WhatsApp Business</h3>
              </div>

              {orderPrepared ? (
                <p className="text-xs font-medium text-[#1E98A0]">
                  Resumen validado y listo para enviar a FITNESS &amp; ACTIVE.
                </p>
              ) : (
                <p className="text-xs text-[#526474]">
                  Completa tus datos a la izquierda para incluir tu nombre y teléfono en el mensaje
                  automático.
                </p>
              )}

              <pre className="p-3.5 rounded-xl bg-[#F4F6F8] border border-[#DDE3EA] text-[11.5px] text-[#062134] whitespace-pre-wrap font-sans leading-relaxed max-h-56 overflow-y-auto">
                {orderMessage}
              </pre>

              {whatsAppHref ? (
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-lg bg-[#26B8C1] text-[#062134] font-bold text-sm hover:bg-[#062134] hover:text-white transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enviar pedido por WhatsApp Business</span>
                </a>
              ) : (
                <div className="p-4 rounded-xl bg-[#F4F6F8] border border-[#DDE3EA] space-y-3">
                  <div className="flex items-start gap-2 text-xs text-[#394D5E]">
                    <Info className="w-4 h-4 text-[#26B8C1] shrink-0 mt-0.5" />
                    <p>
                      <strong className="text-[#062134]">
                        Número oficial pendiente de configuración:
                      </strong>{' '}
                      Aún no se ha registrado un número corporativo de WhatsApp Business. Configura
                      el número real de la empresa o copia el resumen del pedido.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={onOpenStoreAdmin}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#062134] text-white text-xs font-semibold hover:bg-[#26B8C1] hover:text-[#062134] transition-colors"
                    >
                      <Settings2 className="w-3.5 h-3.5" />
                      <span>Configurar número oficial</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#CBD5DF] text-xs font-semibold text-[#062134] hover:border-[#26B8C1]"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1E98A0]" />
                          <span>Resumen copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar resumen</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
