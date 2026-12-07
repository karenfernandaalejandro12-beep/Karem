import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { ALL_DISCIPLINES, EDITORIAL_GUIDES } from '../data/products';
import { CatalogFilters, Discipline, RoutePage } from '../types/store';
import { BrandImage } from './BrandImage';

interface DisciplinesAndGuidesPageProps {
  onNavigate: (page: RoutePage, filterOverrides?: Partial<CatalogFilters>) => void;
}

export function DisciplinesAndGuidesPage({ onNavigate }: DisciplinesAndGuidesPageProps) {
  const [activeGuideId, setActiveGuideId] = useState(EDITORIAL_GUIDES[0].id);
  const activeGuide =
    EDITORIAL_GUIDES.find((g) => g.id === activeGuideId) || EDITORIAL_GUIDES[0];

  const handleSelectDiscipline = (discipline: Discipline) => {
    onNavigate('catalogo', {
      gender: 'todos',
      category: 'todas',
      discipline,
      onlyNew: false,
      onlySale: false,
    });
  };

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="bg-[#062134] text-white py-14 sm:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-alternates text-[#26B8C1] text-xs sm:text-sm font-semibold tracking-wider uppercase mb-2">
            Disciplinas y guía deportiva
          </p>
          <h1 className="text-[28px] sm:text-[40px] font-bold tracking-tight max-w-2xl mb-4">
            ENCUENTRA TU EQUIPAMIENTO IDEAL
          </h1>
          <p className="text-white/80 text-[15px] sm:text-[16px] max-w-2xl leading-relaxed">
            Cada actividad física exige distinto nivel de soporte, elasticidad y transpirabilidad.
            Explora nuestras recomendaciones para mujeres y hombres según tu forma de entrenar.
          </p>
        </div>
      </section>

      {/* Disciplines Grid */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_DISCIPLINES.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl overflow-hidden border border-[#E5EBF1] bg-white flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F4F6F8]">
                <BrandImage
                  src={item.image}
                  alt={`Equipamiento para ${item.name}`}
                  className={`w-full h-full object-cover ${item.positionClass}`}
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-xl font-bold text-[#062134] mb-2">{item.name}</h2>
                <p className="text-sm text-[#526474] leading-relaxed mb-5 flex-1">
                  {item.subtitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectDiscipline(item.name)}
                    className="px-4 py-2.5 rounded-lg bg-[#062134] text-white text-xs font-bold hover:bg-[#26B8C1] hover:text-[#062134] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Ver colección {item.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Marketing de Contenidos — Guía Deportiva */}
      <section className="bg-[#F4F6F8] border-t border-[#E5EBF1] py-14 sm:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold text-[#26B8C1] tracking-wider uppercase mb-1.5">
              Marketing de contenidos · Asesoría práctica
            </p>
            <h2 className="text-[24px] sm:text-[32px] font-bold text-[#062134]">
              Guías sobre tallas, materiales y cuidado
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Guide Selector List */}
            <div className="lg:col-span-4 space-y-3">
              {EDITORIAL_GUIDES.map((guide) => {
                const active = guide.id === activeGuide.id;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => setActiveGuideId(guide.id)}
                    className={`w-full text-left p-5 rounded-xl border transition-colors ${
                      active
                        ? 'bg-[#062134] text-white border-[#062134]'
                        : 'bg-white text-[#062134] border-[#E5EBF1] hover:border-[#26B8C1]'
                    }`}
                  >
                    <p
                      className={`text-xs mb-1 ${
                        active ? 'text-[#26B8C1]' : 'text-[#526474]'
                      }`}
                    >
                      {guide.category} · {guide.readTime}
                    </p>
                    <h3 className="text-[15px] font-bold leading-snug">{guide.title}</h3>
                  </button>
                );
              })}
            </div>

            {/* Active Article Reader */}
            <article className="lg:col-span-8 bg-white rounded-2xl border border-[#E5EBF1] overflow-hidden">
              <div className="aspect-[16/9] max-h-[340px] w-full overflow-hidden bg-[#F4F6F8]">
                <BrandImage
                  src={activeGuide.imageUrl}
                  alt={activeGuide.title}
                  className={`w-full h-full object-cover ${
                    activeGuide.imagePositionClass || 'object-center'
                  }`}
                />
              </div>
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#526474] mb-2">
                    <BookOpen className="w-3.5 h-3.5 text-[#26B8C1]" />
                    <span>{activeGuide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeGuide.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#062134] mb-2">{activeGuide.title}</h3>
                  <p className="text-[15px] text-[#394D5E] leading-relaxed">
                    {activeGuide.summary}
                  </p>
                </div>

                <div className="space-y-5 pt-4 border-t border-[#EFF3F7]">
                  {activeGuide.sections.map((sec) => (
                    <div key={sec.heading}>
                      <h4 className="text-base font-bold text-[#062134] mb-1.5">{sec.heading}</h4>
                      <p className="text-sm text-[#394D5E] leading-relaxed">{sec.body}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#EFF3F7] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#526474]">
                    Recomendado para:{' '}
                    <strong className="text-[#062134]">{activeGuide.recommendedDiscipline}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectDiscipline(activeGuide.recommendedDiscipline)}
                    className="px-5 py-2.5 rounded-lg bg-[#26B8C1] text-[#062134] font-bold text-xs hover:bg-[#062134] hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Ver prendas para {activeGuide.recommendedDiscipline}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
