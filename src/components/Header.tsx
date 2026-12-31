import { useState } from 'react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

export function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const navLinks = [
    { href: '#estimator', label: t.nav.estimator },
    { href: '#schedule', label: t.nav.schedule },
    { href: '#services', label: t.nav.services },
    { href: '#our-work', label: t.nav.ourWork },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#faq', label: t.nav.faq },
  ];

  const closeMenu = () => setMobileMenuOpen(false);
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#D5DFD9] text-[#152320]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Brand Logo & Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 lg:flex-none lg:shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E724C] rounded-md"
        >
          {biz.logoUrl && !logoFailed ? (
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center rounded-lg bg-white border border-[#D5DFD9] px-1.5 py-1 shadow-sm shrink-0 overflow-hidden">
                <img
                  src={resolveAssetUrl(biz.logoUrl)}
                  alt={biz.businessName}
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="h-9 sm:h-11 w-auto max-w-[110px] object-contain"
                />
              </span>
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-display font-bold text-sm sm:text-base lg:text-[1.1rem] tracking-tight text-[#263F39] truncate whitespace-nowrap">
                  <span className="sm:hidden">{biz.shortName}</span>
                  <span className="hidden sm:inline">{biz.businessName}</span>
                </span>
                <span className="text-[11px] font-semibold text-[#2E724C] hidden sm:block mt-0.5 whitespace-nowrap truncate">
                  {language === 'es'
                    ? 'Byhalia, MS · Norte de Mississippi y Memphis'
                    : 'Byhalia, MS · North Mississippi & West TN'}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandMark size="md" variant="light" />
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#263F39] truncate whitespace-nowrap">
                  <span className="sm:hidden">{biz.shortName}</span>
                  <span className="hidden sm:inline">{biz.businessName}</span>
                </span>
                <span className="text-[11px] font-semibold text-[#2E724C] hidden sm:block mt-0.5 whitespace-nowrap truncate">
                  {language === 'es'
                    ? 'Byhalia, MS · Norte de Mississippi y Memphis'
                    : 'Byhalia, MS · North Mississippi & West TN'}
                </span>
              </div>
            </div>
          )}
          <span className="sr-only">{biz.businessName}</span>
        </a>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-semibold text-[#152320]/85 shrink-0"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#2E724C] transition-colors whitespace-nowrap py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Cluster: Bilingual Toggle + Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={language === 'en' ? 'Cambiar a Español' : 'Switch to English'}
            className="inline-flex items-center justify-center gap-1 sm:gap-1.5 h-9 px-2 sm:px-2.5 rounded-md border border-[#D5DFD9] hover:border-[#2E724C] bg-[#F5F7F5] text-xs font-semibold text-[#152320] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#2E724C] shrink-0" aria-hidden="true" />
            <span>{language === 'en' ? 'ES' : 'EN'}</span>
          </button>

          {hasPhone ? (
            <a
              href={biz.phoneHref}
              onClick={(e) => {
                e.preventDefault();
                openCallModal();
              }}
              aria-label={`${t.nav.callNow} ${biz.phone}`}
              className="inline-flex items-center justify-center gap-1.5 bg-[#2E724C] hover:bg-[#24593B] text-white font-semibold text-xs sm:text-sm h-9 w-9 sm:w-auto sm:px-4 rounded-md transition-colors duration-150 whitespace-nowrap shadow-sm shrink-0"
            >
              <Phone className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#A7D7BA] shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline font-mono tabular-nums">{biz.phone}</span>
            </a>
          ) : (
            <a
              href="#site-visit-form"
              className="inline-flex items-center justify-center gap-1.5 bg-[#2E724C] hover:bg-[#24593B] text-white font-semibold text-xs sm:text-sm h-9 px-3 sm:px-4 rounded-md transition-colors duration-150 whitespace-nowrap shadow-sm shrink-0"
            >
              <span>{t.nav.schedule}</span>
            </a>
          )}

          {/* Mobile Hamburger Menu Button (< lg) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D5DFD9] bg-white text-[#152320] hover:border-[#2E724C] transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D5DFD9] bg-[#F5F7F5] px-4 py-4 space-y-3 shadow-lg">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-md bg-white border border-[#D5DFD9] text-sm font-semibold text-[#152320] hover:border-[#2E724C] text-center truncate"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {hasPhone && (
            <a
              href={biz.phoneHref}
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
                openCallModal();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#2E724C] hover:bg-[#24593B] text-white font-semibold text-sm px-4 py-3 rounded-md transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4 text-[#A7D7BA] shrink-0" aria-hidden="true" />
              <span>
                {t.nav.callNow} · <span className="font-mono tabular-nums">{biz.phone}</span>
              </span>
            </a>
          )}
        </div>
      )}
    </header>
  );
}
