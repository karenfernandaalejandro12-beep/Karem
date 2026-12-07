import {
  Activity,
  ArrowRight,
  BookOpen,
  Dumbbell,
  ExternalLink,
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BRAND_ASSETS, EDITORIAL_GUIDES } from '../data/products';
import { CatalogFilters, RoutePage } from '../types/store';
import { BrandImage } from './BrandImage';

export const OFFICIAL_BLOG_URL =
  'https://sites.google.com/view/fitness-active-blog-y-consejos/full-page-embed';

interface BlogPageProps {
  onNavigate: (page: RoutePage, filterOverrides?: Partial<CatalogFilters>) => void;
}

const BLOG_TOPICS = [
  {
    icon: Activity,
    title: 'Actividad física',
    description:
      'Ideas prácticas para incorporar el movimiento a tu rutina semanal en Lima Metropolitana y Callao.',
  },
  {
    icon: Dumbbell,
    title: 'Entrenamiento',
    description:
      'Recomendaciones para sesiones de gimnasio, running, entrenamiento funcional y pilates.',
  },
  {
    icon: HeartPulse,
    title: 'Bienestar integral',
    description:
      'Hábitos de constancia, descanso activo y motivación diaria para cuidar tu cuerpo y mente.',
  },
  {
    icon: Sparkles,
    title: 'Consejos deportivos',
    description:
      'Cómo elegir telas transpirables, tallas cómodas y prendas adecuadas según cada clima y disciplina.',
  },
];

export function BlogPage({ onNavigate }: BlogPageProps) {
  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="bg-[#062134] text-white py-14 sm:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-alternates text-[#26B8C1] text-xs sm:text-sm font-semibold tracking-wider uppercase mb-2">
            Comunidad FITNESS &amp; ACTIVE
          </p>
          <h1 className="text-[28px] sm:text-[40px] font-bold tracking-tight max-w-2xl mb-4">
            BLOG Y CONSEJOS
          </h1>
          <p className="text-white/85 text-[15px] sm:text-[16.5px] max-w-2xl leading-relaxed mb-7">
            Explora nuestros artículos sobre actividad física, entrenamiento, bienestar y consejos
            deportivos pensados para acompañarte en cada objetivo.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={OFFICIAL_BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#26B8C1] text-[#062134] font-bold text-sm tracking-wide hover:bg-white transition-colors whitespace-nowrap"
            >
              <span>VISITAR BLOG</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('disciplinas')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/35 text-white font-semibold text-sm hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <span>Ver guías por disciplina</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Direct Blog Portal Card (Respecting Google Sites X-Frame-Options / CSP Security Headers) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="rounded-2xl overflow-hidden border border-[#E5EBF1] bg-[#F4F6F8] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] bg-[#062134]">
            <BrandImage
              src={BRAND_ASSETS.heroDuo}
              alt="Blog y consejos deportivos FITNESS & ACTIVE para mujeres y hombres"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#062134]/75 via-[#062134]/15 to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="font-alternates text-[#26B8C1] text-xs font-semibold tracking-wider uppercase mb-1">
                Publicación oficial en Google Sites
              </p>
              <p className="text-lg sm:text-xl font-bold">
                Artículos de entrenamiento, bienestar y vida activa
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 bg-white flex flex-col justify-center space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#26B8C1] tracking-wider uppercase mb-2">
                Acceso directo y seguro
              </p>
              <h2 className="text-2xl sm:text-[28px] font-bold text-[#062134] leading-tight mb-3">
                Lee todos los artículos del Blog FITNESS &amp; ACTIVE
              </h2>
              <p className="text-[14.5px] text-[#394D5E] leading-relaxed">
                Nuestro blog está alojado en Google Sites, plataforma que por política de seguridad
                no permite la visualización incrustada mediante marco (iframe). Para garantizarte
                una lectura cómoda, completa y sin restricciones en computadoras o celulares, puedes
                abrirlo directamente en una nueva pestaña conservando tu navegación y tu carrito en
                la tienda.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F4F6F8] border border-[#E5EBF1] flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#26B8C1] shrink-0 mt-0.5" />
              <div className="text-xs text-[#526474] leading-relaxed">
                <p className="font-semibold text-[#062134] mb-0.5">
                  Enlace oficial verificado
                </p>
                <p className="break-all">
                  sites.google.com/view/fitness-active-blog-y-consejos
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href={OFFICIAL_BLOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#062134] text-white font-bold text-sm tracking-wide hover:bg-[#26B8C1] hover:text-[#062134] transition-colors whitespace-nowrap"
              >
                <span>VISITAR BLOG</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() =>
                  onNavigate('catalogo', {
                    gender: 'todos',
                    category: 'todas',
                    discipline: 'todas',
                    onlyNew: false,
                    onlySale: false,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-[#CBD5DF] text-[#062134] font-semibold text-sm hover:border-[#062134] transition-colors whitespace-nowrap"
              >
                <span>Explorar catálogo</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Themes Grid */}
      <section className="bg-[#F4F6F8] border-y border-[#E5EBF1] py-14 sm:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#26B8C1] tracking-wider uppercase mb-2">
              ¿Qué encontrarás en el blog?
            </p>
            <h2 className="text-[24px] sm:text-[30px] font-bold text-[#062134] tracking-tight">
              Contenido pensado para mujeres y hombres activos
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BLOG_TOPICS.map((topic) => {
              const Icon = topic.icon;
              return (
                <div
                  key={topic.title}
                  className="p-6 rounded-xl bg-white border border-[#E5EBF1] flex flex-col"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#F4F6F8] border border-[#DDE3EA] flex items-center justify-center text-[#26B8C1] mb-4">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-base font-bold text-[#062134] mb-2">{topic.title}</h3>
                  <p className="text-[13.5px] text-[#526474] leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick In-Store Guides & Catalog Links */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#26B8C1] tracking-wider uppercase mb-1.5">
              Lectura rápida en tienda
            </p>
            <h2 className="text-[22px] sm:text-[28px] font-bold text-[#062134]">
              Consejos sobre prendas y equipamiento
            </h2>
          </div>
          <a
            href={OFFICIAL_BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E98A0] hover:text-[#062134] whitespace-nowrap"
          >
            <span>Ir al Blog completo</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDITORIAL_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="rounded-xl overflow-hidden border border-[#E5EBF1] bg-white flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#F4F6F8] overflow-hidden">
                <BrandImage
                  src={guide.imageUrl}
                  alt={guide.title}
                  className={`w-full h-full object-cover ${
                    guide.imagePositionClass || 'object-top'
                  }`}
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-1.5 text-xs text-[#526474] mb-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#26B8C1]" />
                  <span>{guide.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{guide.readTime}</span>
                </div>
                <h3 className="text-base font-bold text-[#062134] leading-snug mb-2">
                  {guide.title}
                </h3>
                <p className="text-[13.5px] text-[#526474] leading-relaxed mb-4 flex-1">
                  {guide.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('disciplinas')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#062134] hover:text-[#26B8C1] transition-colors self-start"
                >
                  <span>Leer guía completa</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Balanced Store CTA Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#062134] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <p className="font-alternates text-[#26B8C1] text-xs font-semibold tracking-wider uppercase mb-1">
              Equípate para entrenar
            </p>
            <h3 className="text-xl sm:text-2xl font-bold">
              Descubre nuestras prendas deportivas para mujer y hombre
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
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
              className="px-5 py-3 rounded-lg bg-[#26B8C1] text-[#062134] font-bold text-xs tracking-wide hover:bg-white transition-colors"
            >
              MUJER
            </button>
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
              className="px-5 py-3 rounded-lg bg-white text-[#062134] font-bold text-xs tracking-wide hover:bg-[#26B8C1] transition-colors"
            >
              HOMBRE
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
