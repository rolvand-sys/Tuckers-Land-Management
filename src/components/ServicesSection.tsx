import type React from 'react';
import {
  ArrowUpRight,
  Check,
  CloudLightning,
  Disc,
  Landmark,
  Layers,
  Shield,
  Shovel,
  Trees,
  Truck,
  Wheat,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import type { CmsServiceIcon } from '../types/cms';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

const serviceIconMap: Record<CmsServiceIcon, React.ComponentType<{ className?: string }>> = {
  trees: Trees,
  layers: Layers,
  wheat: Wheat,
  disc: Disc,
  shovel: Shovel,
  'cloud-lightning': CloudLightning,
  shield: Shield,
  wrench: Wrench,
  truck: Truck,
  landmark: Landmark,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { language } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.services;

  const handleRequestQuote = (serviceId: string) => {
    onSelectService(serviceId);
    const formEl = document.getElementById('site-visit-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const gridColsClass =
    cms.services.length === 4
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="services" className="bg-white py-16 sm:py-22 border-b border-[#D5DFD9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs sm:text-sm font-semibold text-[#2E724C]">
            {sec.kicker[language]}
          </p>
          <h2
            className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.015em] text-[#152320] leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            {sec.title[language]}
          </h2>
          <p className="text-sm sm:text-base text-[#4A5D57] leading-relaxed">
            {sec.subtitle[language]}
          </p>
        </div>

        <div className={`grid ${gridColsClass} gap-6`}>
          {cms.services.map((service) => {
            const Icon = serviceIconMap[service.icon] ?? Trees;
            const title = language === 'es' ? service.titleEs : service.titleEn;
            const summary = language === 'es' ? service.summaryEs : service.summaryEn;
            const highlights = language === 'es' ? service.highlightsEs : service.highlightsEn;

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between bg-[#F5F7F5] border border-[#D5DFD9] hover:border-[#2E724C] rounded-xl p-6 sm:p-7 transition-colors duration-150"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#4A5D57] tabular-nums">
                      {service.number}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#263F39] text-[#A7D7BA] border border-[#2E724C]/70 flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.01em] text-[#152320] leading-snug">
                    {title}
                  </h3>

                  <p className="text-sm text-[#4A5D57] leading-relaxed">{summary}</p>

                  {highlights.length > 0 && (
                    <ul className="space-y-2 pt-3 border-t border-[#D5DFD9]">
                      {highlights.map((item) => (
                        <li
                          key={item}
                          className="text-xs sm:text-[13px] font-medium text-[#152320] flex items-center gap-2"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-[#2E724C] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-6 mt-2">
                  <button
                    type="button"
                    onClick={() => handleRequestQuote(service.id)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2E724C] hover:text-[#152320] transition-colors cursor-pointer"
                  >
                    <span>{sec.requestAction[language]}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
