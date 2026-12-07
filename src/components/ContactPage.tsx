import { FormEvent, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Clock,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  RefreshCw,
  Settings2,
  Share2,
  Shield,
} from 'lucide-react';
import { StoreConfig } from '../types/store';
import { buildWhatsAppUrl } from '../utils/format';

interface ContactPageProps {
  storeConfig: StoreConfig;
  initialLegalTab?: 'faq' | 'privacidad' | 'cambios' | 'reclamaciones';
  onOpenStoreAdmin: () => void;
}

const FAQS = [
  {
    q: '¿Los productos y precios actuales representan inventario en tiempo real?',
    a: 'Actualmente el catálogo muestra 12 prendas demostrativas editables con precios referenciales en soles (S/). Antes del lanzamiento comercial, FITNESS & ACTIVE actualizará el inventario real y los precios definitivos.',
  },
  {
    q: '¿Cómo puedo elegir la talla correcta?',
    a: 'En la página de cada producto encontrarás el botón "Guía de tallas" con medidas referenciales en centímetros para mujer y hombre, además de recomendaciones en nuestra sección de Disciplinas.',
  },
  {
    q: '¿Cómo se coordina un pedido actualmente?',
    a: 'Puedes agregar tus prendas al carrito, completar tus datos en "Iniciar pedido" y generar un resumen listo para enviar al número oficial de WhatsApp Business una vez configurado.',
  },
  {
    q: '¿Aceptarán pagos con Yape, Plin y tarjetas?',
    a: 'La tienda cuenta con la estructura preparada para integrar Yape, Plin y tarjetas bancarias de forma segura. Estas pasarelas se activarán únicamente cuando se concluya su integración oficial.',
  },
];

export function ContactPage({
  storeConfig,
  initialLegalTab = 'faq',
  onOpenStoreAdmin,
}: ContactPageProps) {
  const [activeTab, setActiveTab] = useState<'faq' | 'privacidad' | 'cambios' | 'reclamaciones'>(
    initialLegalTab
  );

  // Inquiry form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Consulta sobre productos y tallas');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // Complaints book draft form (clearly labeled as pending publication setup)
  const [claimName, setClaimName] = useState('');
  const [claimDoc, setClaimDoc] = useState('');
  const [claimType, setClaimType] = useState<'Reclamo' | 'Queja'>('Reclamo');
  const [claimDetail, setClaimDetail] = useState('');
  const [claimSaved, setClaimSaved] = useState(false);

  const directWhatsApp = buildWhatsAppUrl(
    storeConfig.whatsappNumber,
    'Hola FITNESS & ACTIVE, tengo una consulta desde la tienda online.'
  );

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (name.trim().length < 3) errs.name = 'Ingresa tu nombre completo.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      errs.email = 'Ingresa un correo electrónico válido.';
    if (message.trim().length < 10)
      errs.message = 'Cuéntanos un poco más sobre tu consulta (mínimo 10 caracteres).';

    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      try {
        const list = JSON.parse(localStorage.getItem('fitness_active_inquiries_v1') || '[]');
        list.push({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject,
          message: message.trim(),
          createdAt: new Date().toISOString(),
        });
        localStorage.setItem('fitness_active_inquiries_v1', JSON.stringify(list));
      } catch {
        // Ignore storage failure
      }
      setSubmitting(false);
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 350);
  };

  const handleClaimPreview = (e: FormEvent) => {
    e.preventDefault();
    if (!claimName.trim() || !claimDoc.trim() || !claimDetail.trim()) return;
    setClaimSaved(true);
  };

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-[#062134] text-white py-14 sm:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <p className="font-alternates text-[#26B8C1] text-xs sm:text-sm font-semibold tracking-wider uppercase mb-2">
              Atención al cliente · Callao y Lima Metropolitana
            </p>
            <h1 className="text-[28px] sm:text-[40px] font-bold tracking-tight mb-3">Contacto</h1>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl">
              Escríbenos para consultas sobre tallas, prendas o coordinación de pedidos. Los datos
              de contacto corporativos se muestran conforme a la configuración oficial de la tienda.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenStoreAdmin}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 border border-white/25 text-xs font-semibold text-white hover:bg-[#26B8C1] hover:text-[#062134] hover:border-[#26B8C1] transition-colors self-start md:self-auto whitespace-nowrap"
          >
            <Settings2 className="w-4 h-4" />
            <span>Completar datos oficiales de contacto</span>
          </button>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5EBF1] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#062134] mb-1.5">Formulario de consultas</h2>
            <p className="text-sm text-[#526474] mb-6">
              Déjanos tu mensaje y te orientaremos con la información que necesites.
            </p>

            {submitted ? (
              <div className="p-6 rounded-xl bg-[#E9F8F9] border border-[#26B8C1]/40 text-[#062134] space-y-2">
                <div className="flex items-center gap-2 font-bold text-base">
                  <CheckCircle2 className="w-5 h-5 text-[#1E98A0]" />
                  <span>Consulta registrada</span>
                </div>
                <p className="text-sm text-[#394D5E]">
                  Tu mensaje fue validado y guardado localmente en modo de demostración. Para envío
                  automático por correo se conectará al buzón corporativo oficial al publicar la
                  tienda.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-4 py-2 rounded-lg bg-[#062134] text-white text-xs font-semibold hover:bg-[#26B8C1] hover:text-[#062134] transition-colors"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-[#062134] mb-1.5"
                    >
                      Nombre completo *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
                    />
                    {formErrors.name && (
                      <p role="alert" className="text-xs text-[#B42318] mt-1">
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-[#062134] mb-1.5"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="correo@ejemplo.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
                    />
                    {formErrors.email && (
                      <p role="alert" className="text-xs text-[#B42318] mt-1">
                        {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold text-[#062134] mb-1.5"
                    >
                      Teléfono / WhatsApp (opcional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ej. 999 000 000"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-bold text-[#062134] mb-1.5"
                    >
                      Motivo de consulta
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] bg-white text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
                    >
                      <option>Consulta sobre productos y tallas</option>
                      <option>Coordinación de pedido</option>
                      <option>Cambios o devoluciones</option>
                      <option>Información general</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold text-[#062134] mb-1.5"
                  >
                    Mensaje *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escribe aquí tu consulta..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#062134] focus:border-[#26B8C1] focus:outline-none"
                  />
                  {formErrors.message && (
                    <p role="alert" className="text-xs text-[#B42318] mt-1">
                      {formErrors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3.5 rounded-lg bg-[#062134] text-white font-bold text-sm hover:bg-[#26B8C1] hover:text-[#062134] transition-colors disabled:opacity-60"
                >
                  {submitting ? 'Enviando consulta...' : 'Enviar consulta'}
                </button>
              </form>
            )}
          </div>

          {/* Official Contact Channels (Never Invented) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-[#F4F6F8] border border-[#E5EBF1] space-y-5">
              <h2 className="text-base font-bold text-[#062134]">Canales oficiales</h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#26B8C1] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#062134]">Correo corporativo</p>
                    <p className="text-[#526474] text-[13.5px]">
                      {storeConfig.corporateEmail || 'Pendiente de configurar antes de publicar'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#26B8C1] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#062134]">WhatsApp Business oficial</p>
                    {directWhatsApp ? (
                      <a
                        href={directWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1E98A0] font-semibold hover:underline text-[13.5px]"
                      >
                        +{storeConfig.whatsappNumber} (Abrir chat)
                      </a>
                    ) : (
                      <p className="text-[#526474] text-[13.5px]">
                        Número oficial configurable pendiente de registro
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#26B8C1] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#062134]">Ubicación de tienda</p>
                    <p className="text-[#526474] text-[13.5px]">
                      {storeConfig.storeAddress ||
                        'Callao, Perú (dirección exacta pendiente de completar)'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#26B8C1] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#062134]">Horarios de atención</p>
                    <p className="text-[#526474] text-[13.5px]">
                      {storeConfig.businessHours || 'Horario oficial pendiente de confirmar'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Share2 className="w-5 h-5 text-[#26B8C1] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#062134]">Redes sociales</p>
                    <p className="text-[#526474] text-[13.5px]">
                      {storeConfig.instagramHandle || storeConfig.facebookHandle || storeConfig.tiktokHandle
                        ? [
                            storeConfig.instagramHandle && `Instagram: ${storeConfig.instagramHandle}`,
                            storeConfig.facebookHandle && `Facebook: ${storeConfig.facebookHandle}`,
                            storeConfig.tiktokHandle && `TikTok: ${storeConfig.tiktokHandle}`,
                          ]
                            .filter(Boolean)
                            .join(' · ')
                        : 'Enlaces oficiales de Instagram, Facebook y TikTok pendientes de vincular'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legal & Help Center Tabs */}
      <section
        id="centro-legal"
        className="bg-[#F4F6F8] border-t border-[#E5EBF1] py-14 sm:py-18"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#26B8C1] tracking-wider uppercase mb-1.5">
              Información al consumidor y documentos base
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062134]">
              Ayuda, políticas y Libro de Reclamaciones
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {(
              [
                { id: 'faq', label: 'Preguntas frecuentes', icon: HelpCircle },
                { id: 'privacidad', label: 'Política de privacidad', icon: Shield },
                { id: 'cambios', label: 'Cambios y devoluciones', icon: RefreshCw },
                { id: 'reclamaciones', label: 'Libro de Reclamaciones', icon: BookMarked },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors ${
                    active
                      ? 'bg-[#062134] text-white border-[#062134]'
                      : 'bg-white text-[#062134] border-[#CBD5DF] hover:border-[#26B8C1]'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#26B8C1]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl border border-[#E5EBF1] p-6 sm:p-8">
            {activeTab === 'faq' && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-[#062134]">Preguntas frecuentes</h3>
                <div className="divide-y divide-[#EFF3F7]">
                  {FAQS.map((item) => (
                    <div key={item.q} className="py-4 first:pt-0 last:pb-0">
                      <h4 className="text-sm sm:text-[15px] font-bold text-[#062134] mb-1.5">
                        {item.q}
                      </h4>
                      <p className="text-sm text-[#526474] leading-relaxed">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'privacidad' && (
              <div className="space-y-4 text-sm text-[#394D5E] leading-relaxed">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFF3F7]">
                  <h3 className="text-lg font-bold text-[#062134]">Política de privacidad</h3>
                  <span className="text-xs font-semibold text-[#1E98A0]">
                    Borrador base · Pendiente de completar y validar antes de publicar
                  </span>
                </div>
                <p>
                  <strong>FITNESS &amp; ACTIVE E.I.R.L.</strong> respetará el tratamiento de los
                  datos personales conforme a la Ley N.° 29733 (Ley de Protección de Datos
                  Personales del Perú) y su reglamento.
                </p>
                <p>
                  Los datos solicitados en formularios de consulta, pedido o suscripción voluntaria
                  serán utilizados únicamente para responder solicitudes, coordinar compras y, solo
                  con consentimiento expreso del usuario, enviar novedades comerciales.
                </p>
                <p className="text-xs text-[#526474]">
                  Nota para publicación: completar RUC, domicilio legal en Callao, código de banco
                  de datos y correo oficial de atención de derechos ARCO previa revisión legal.
                </p>
              </div>
            )}

            {activeTab === 'cambios' && (
              <div className="space-y-4 text-sm text-[#394D5E] leading-relaxed">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFF3F7]">
                  <h3 className="text-lg font-bold text-[#062134]">
                    Política de cambios y devoluciones
                  </h3>
                  <span className="text-xs font-semibold text-[#1E98A0]">
                    Estructura base · Pendiente de validar condiciones comerciales
                  </span>
                </div>
                <p>
                  Esta sección detallará los plazos vigentes, estado requerido de la prenda (sin
                  uso, con etiquetas y comprobante), criterios para cambios de talla y el proceso de
                  gestión con <strong>FITNESS &amp; ACTIVE E.I.R.L.</strong>
                </p>
                <p className="text-xs text-[#526474]">
                  No se muestran plazos ni condiciones de garantía inventadas. Completa y valida
                  esta política comercial antes de activar ventas públicas.
                </p>
              </div>
            )}

            {activeTab === 'reclamaciones' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFF3F7]">
                  <div>
                    <h3 className="text-lg font-bold text-[#062134]">
                      Libro de Reclamaciones Virtual
                    </h3>
                    <p className="text-xs text-[#526474] mt-0.5">
                      Razón social: FITNESS &amp; ACTIVE E.I.R.L. · Callao, Perú · RUC y dirección
                      exacta pendientes de completar antes de publicar.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#1E98A0]">
                    Módulo base · Pendiente de conexión legal
                  </span>
                </div>

                {claimSaved ? (
                  <div className="p-5 rounded-xl bg-[#E9F8F9] border border-[#26B8C1]/40 text-sm text-[#062134]">
                    <p className="font-bold mb-1">Vista previa de hoja registrada localmente</p>
                    <p className="text-xs text-[#394D5E]">
                      Este formulario es una estructura preparatoria conforme al estándar peruano de
                      Libro de Reclamaciones. Antes de salir a producción debe conectarse al sistema
                      oficial de numeración correlativa y envío de constancia por correo de FITNESS
                      &amp; ACTIVE E.I.R.L.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setClaimSaved(false);
                        setClaimName('');
                        setClaimDoc('');
                        setClaimDetail('');
                      }}
                      className="mt-3 px-4 py-2 rounded-lg bg-[#062134] text-white text-xs font-semibold"
                    >
                      Volver al formulario base
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleClaimPreview} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#062134] mb-1.5">
                        Nombres y apellidos *
                      </label>
                      <input
                        type="text"
                        required
                        value={claimName}
                        onChange={(e) => setClaimName(e.target.value)}
                        placeholder="Consumidor"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#062134] mb-1.5">
                        DNI / CE *
                      </label>
                      <input
                        type="text"
                        required
                        value={claimDoc}
                        onChange={(e) => setClaimDoc(e.target.value)}
                        placeholder="Número de documento"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#062134] mb-1.5">
                        Tipo de registro
                      </label>
                      <div className="flex gap-3">
                        {(['Reclamo', 'Queja'] as const).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setClaimType(t)}
                            className={`px-4 py-2 rounded-lg text-xs font-semibold border ${
                              claimType === t
                                ? 'bg-[#062134] text-white border-[#062134]'
                                : 'bg-white text-[#394D5E] border-[#CBD5DF]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#062134] mb-1.5">
                        Detalle del reclamo o queja *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={claimDetail}
                        onChange={(e) => setClaimDetail(e.target.value)}
                        placeholder="Describe el producto, servicio y solicitud..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="px-5 py-3 rounded-lg bg-[#062134] text-white text-xs font-bold hover:bg-[#26B8C1] hover:text-[#062134] transition-colors"
                      >
                        Probar registro en modo borrador
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
