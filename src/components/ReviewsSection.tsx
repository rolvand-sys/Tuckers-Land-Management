import { ExternalLink, Globe, MapPin, MessageSquare, Quote, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import {
  TLM_FACEBOOK_URL,
  TLM_GOOGLE_PROFILE_URL,
} from '../data/defaultCms';

export function ReviewsSection() {
  const { language, t } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.reviews;
  const rating = cms.business.googleRating || 5.0;
  const filledStars = Math.round(rating);
  const hasReviews = cms.reviews.length > 0;

  return (
    <section
      id="reviews"
      className="wood-grain-band text-[#F5F7F5] py-16 sm:py-22 border-b border-[#A7D7BA]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-display text-xs sm:text-sm font-bold tracking-wide text-[#A7D7BA]">
              {sec.kicker[language]}
            </p>
            <h2
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.85rem] tracking-[-0.02em] text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {sec.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#F5F7F5]/85 leading-relaxed">
              {sec.subtitle[language]}
            </p>
          </div>

          {hasReviews && (
            <div className="bg-[#263F39] border border-[#A7D7BA]/40 rounded-xl px-5 py-4 flex items-center gap-4 shrink-0 self-start md:self-auto shadow-lg">
              <div>
                <p className="font-display font-bold text-3xl text-[#A7D7BA] leading-none tabular-nums">
                  {rating.toFixed(1)}
                </p>
                <div className="flex items-center gap-0.5 mt-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className={`w-3.5 h-3.5 ${
                        idx < filledStars
                          ? 'fill-current text-[#A7D7BA]'
                          : 'text-white/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="border-l border-white/15 pl-4 text-xs">
                <p className="font-display font-bold text-white">
                  {cms.reviews.length}{' '}
                  {language === 'es' ? 'Reseñas Destacadas' : 'Featured Reviews'}
                </p>
                <p className="text-[#F5F7F5]/75 mt-0.5">
                  Byhalia · North MS &amp; West TN
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 6 Undated Reviews Grid */}
        {hasReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cms.reviews.map((review) => {
              const text = language === 'es' ? review.textEs : review.textEn;
              const loc =
                review.locationEn || review.locationEs
                  ? language === 'es'
                    ? review.locationEs
                    : review.locationEn
                  : review.location;
              const serviceLabel =
                language === 'es' ? review.serviceEs : review.serviceEn;
              const cardStars = Math.max(1, Math.min(5, review.rating || 5));

              return (
                <article
                  key={review.id}
                  className="bg-[#263F39] border border-white/12 hover:border-[#A7D7BA]/60 transition-colors rounded-xl p-6 flex flex-col justify-between gap-5 shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${cardStars} out of 5 stars`}
                      >
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < cardStars
                                ? 'fill-current text-[#A7D7BA]'
                                : 'text-white/25'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <span className="font-display text-[11px] font-semibold text-[#6BC28F]">
                        {serviceLabel || t.reviews.googleBadge}
                      </span>
                    </div>

                    <div className="relative">
                      <Quote
                        className="w-5 h-5 text-[#A7D7BA]/80 mb-2"
                        aria-hidden="true"
                      />
                      <p className="text-sm text-[#F5F7F5]/92 leading-relaxed">{text}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/12 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="font-display font-bold text-white">{review.author}</p>
                      <p className="text-[#F5F7F5]/75 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#A7D7BA]" aria-hidden="true" />
                        <span>{loc}</span>
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href={TLM_GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#263F39] border border-white/15 hover:border-[#A7D7BA] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-[#2E724C] text-[#A7D7BA] flex items-center justify-center">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-white">
                    Google Business
                  </h3>
                  <p className="text-sm text-[#F5F7F5]/85 leading-relaxed">
                    {language === 'es'
                      ? 'Consulta reseñas directamente en Google o comparte tu experiencia tras nuestro trabajo.'
                      : 'Browse live customer reviews directly on Google Business or share your feedback.'}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A7D7BA] group-hover:text-white transition-colors">
                <span>{language === 'es' ? 'Abrir Perfil en Google' : 'Open Google Profile'}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>

            <a
              href={TLM_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#263F39] border border-white/15 hover:border-[#A7D7BA] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-[#2E724C] text-[#A7D7BA] flex items-center justify-center">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-white">
                    Facebook
                  </h3>
                  <p className="text-sm text-[#F5F7F5]/85 leading-relaxed">
                    {language === 'es'
                      ? 'Visita nuestra página oficial en Facebook para ver proyectos recientes o enviarnos mensaje.'
                      : 'Visit our official Facebook page to view field updates or send us a message.'}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A7D7BA] group-hover:text-white transition-colors">
                <span>{language === 'es' ? 'Visitar Facebook' : 'Visit Facebook Page'}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>
          </div>
        )}

        {/* External Profile Links Bar */}
        <div className="bg-[#263F39] border border-[#2E724C]/70 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display text-sm font-bold text-white">{sec.leaveReviewNote[language]}</p>
            <p className="text-sm text-[#F5F7F5]/85 leading-relaxed">
              {language === 'es'
                ? 'Sirviendo a propietarios, fincas, granjas y constructores en Byhalia, el norte de Mississippi y el área de Memphis.'
                : 'Serving homeowners, farms, ranches & builders across Byhalia, North Mississippi & the greater Memphis region.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={TLM_GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#2E724C] hover:bg-[#24593B] border border-[#6BC28F]/45 text-white px-3.5 py-2 text-xs font-display font-bold transition-colors whitespace-nowrap"
            >
              <span>Google Business</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#A7D7BA] shrink-0" aria-hidden="true" />
            </a>
            <a
              href={TLM_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#A7D7BA]/45 hover:border-[#A7D7BA] text-[#F5F7F5] hover:text-[#A7D7BA] px-3.5 py-2 text-xs font-display font-bold transition-colors whitespace-nowrap"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
