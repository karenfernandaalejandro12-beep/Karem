import { ArrowRight, Compass, HeartHandshake, Sparkles, Target, Users } from 'lucide-react';
import { BRAND_ASSETS } from '../data/products';
import { CatalogFilters, RoutePage } from '../types/store';
import { BrandImage } from './BrandImage';

interface AboutPageProps {
  onNavigate: (page: RoutePage, filterOverrides?: Partial<CatalogFilters>) => void;
}

const BRAND_VALUES = [
  {
    name: 'Calidad',
    icon: Target,
    description:
      'Seleccionamos prendas con telas cómodas, resistentes y acabados cuidados para acompañar el entrenamiento constante.',
  },
  {
    name: 'Compromiso',
    icon: HeartHandshake,
    description:
      'Brindamos atención clara, cercana y transparente desde la elección de la talla hasta la coordinación del pedido.',
  },
  {
    name: 'Dinamismo',
    icon: Compass,
    description:
      'Diseñamos y renovamos nuestras líneas pensando en el movimiento real de quienes entrenan todos los días.',
  },
  {
    name: 'Innovación',
    icon: Sparkles,
    description:
      'Apostamos por textiles transpirables, diseños funcionales y una experiencia digital ágil y moderna.',
  },
  {
    name: 'Inclusión',
    icon: Users,
    description:
      'Creamos colecciones equilibradas para mujeres y hombres, adaptadas a distintos cuerpos, estilos y disciplinas.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Editorial Intro */}
      <section className="bg-[#062134] text-white py-16 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-alternates text-[#26B8C1] text-xs sm:text-sm font-semibold tracking-wider uppercase">
              Sobre FITNESS &amp; ACTIVE
            </p>
            <h1 className="text-[28px] sm:text-[40px] font-bold tracking-tight leading-tight">
              Acompañamos cada paso hacia tu mejor versión
            </h1>
            <p className="text-white/85 text-[15.5px] leading-relaxed">
              En <strong>FITNESS &amp; ACTIVE</strong> buscamos acompañar a mujeres y hombres en sus
              actividades deportivas mediante prendas que combinan comodidad, funcionalidad y
              estilo.
            </p>
            <p className="text-white/75 text-[14.5px] leading-relaxed">
              Desde Callao para todo Lima Metropolitana y Callao, reunimos ropa deportiva moderna
              para gimnasio, running, entrenamiento funcional, pilates y actividades al aire libre,
              con la misma dedicación y protagonismo tanto en nuestra línea femenina como masculina.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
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
                Ver línea Mujer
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
                Ver línea Hombre
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-white/15">
              <BrandImage
                src={BRAND_ASSETS.heroDuo}
                alt="Mujer y hombre en movimiento con ropa deportiva FITNESS & ACTIVE"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Official Brand Values */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-[#26B8C1] tracking-wider uppercase mb-2">
            Principios de marca
          </p>
          <h2 className="text-[26px] sm:text-[34px] font-bold text-[#062134] tracking-tight mb-3">
            Nuestros valores
          </h2>
          <p className="text-sm sm:text-base text-[#526474] leading-relaxed">
            Cada colección y cada atención se construyen sobre cinco pilares que definen nuestra
            forma de trabajar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {BRAND_VALUES.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={val.name}
                className="p-6 rounded-xl bg-[#F4F6F8] border border-[#E5EBF1] flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-white border border-[#DDE3EA] flex items-center justify-center text-[#26B8C1]">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <span className="text-xs font-bold text-[#8A9AA8] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#062134] mb-2">{val.name}</h3>
                <p className="text-[13.5px] text-[#526474] leading-relaxed">{val.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visual Balance Showcase + Legal Entity Note */}
      <section className="bg-[#F4F6F8] border-t border-[#E5EBF1] py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#DDE3EA]">
              <BrandImage
                src={BRAND_ASSETS.flatlayEditorial}
                alt="Selección de prendas deportivas FITNESS & ACTIVE"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold text-[#26B8C1] tracking-wider uppercase">
              Identidad empresarial
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062134]">
              Ropa deportiva pensada para tu día a día
            </h2>
            <p className="text-sm sm:text-[15px] text-[#394D5E] leading-relaxed">
              Queremos que entrenar sea una experiencia cómoda y motivadora, sin importar si estás
              dando tus primeros pasos en el gimnasio, mejorando tu ritmo en running o disfrutando
              una sesión de pilates.
            </p>
            <div className="p-4 rounded-xl bg-white border border-[#E5EBF1] text-xs text-[#526474] space-y-1">
              <p>
                <strong className="text-[#062134]">Nombre comercial:</strong> FITNESS &amp; ACTIVE
              </p>
              <p>
                <strong className="text-[#062134]">Razón social:</strong> FITNESS &amp; ACTIVE
                E.I.R.L.
              </p>
              <p>
                <strong className="text-[#062134]">Ubicación comercial:</strong> Callao, Perú ·
                Atención a Lima Metropolitana y Callao
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contacto')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#062134] hover:text-[#26B8C1] transition-colors"
              >
                <span>Ir a la página de Contacto</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
