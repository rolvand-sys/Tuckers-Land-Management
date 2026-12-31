import { Component, type ErrorInfo, type ReactNode, Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { CmsProvider, useCms } from './context/CmsContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LotEstimator } from './components/LotEstimator';
import { SiteVisitCalendar } from './components/SiteVisitCalendar';
import { ServicesSection } from './components/ServicesSection';
import { WorkGallery } from './components/WorkGallery';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import type { ProposalData } from './components/ProposalDocument';
import { CallDispatchModal } from './components/CallDispatchModal';
import { CallProvider } from './context/CallContext';

class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F7F5] text-[#152320] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#D5DFD9] rounded-xl p-6 space-y-4 shadow-sm">
            <h1 className="font-display font-bold text-2xl text-[#152320]">
              Tucker&apos;s Land Management, LLC
            </h1>
            <p className="text-sm text-[#4A5D57]">
              Byhalia, MS 38611 · (662) 551-6418
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-[#2E724C] hover:bg-[#24593B] text-white font-semibold text-sm px-4 py-2 rounded-md cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const AdminCmsDashboard = lazy(() =>
  import('./components/AdminCmsDashboard').then((m) => ({ default: m.AdminCmsDashboard }))
);
const OwnerDashboardModal = lazy(() =>
  import('./components/OwnerDashboardModal').then((m) => ({ default: m.OwnerDashboardModal }))
);
const ContractorQuoteModal = lazy(() =>
  import('./components/ContractorQuoteModal').then((m) => ({ default: m.ContractorQuoteModal }))
);
const ProposalDocument = lazy(() =>
  import('./components/ProposalDocument').then((m) => ({ default: m.ProposalDocument }))
);
const AiReceptionistWidget = lazy(() =>
  import('./components/AiReceptionistWidget').then((m) => ({ default: m.AiReceptionistWidget }))
);

function createInitialProposalData(brandMonogram: string): ProposalData {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');

  return {
    quoteNumber: `${brandMonogram}-${y}-${m}${d}`,
    issueDate: now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    clientName: '',
    clientContact: '',
    propertyAddress: '',
    acreage: 'Forestry Mulching / Land Clearing / Site Prep Scope',
    scopeOfWork:
      "• Tucker's Land Management Scope: Selective forestry mulching & brush clearing, dirt work & site prep, pond construction & cleanouts, culvert installation & gravel driveways, house pads & finished grading, and fallen tree/storm clean-up across Byhalia, North Mississippi & West Tennessee.",
    totalPrice: 2350,
    depositPercent: 30,
    validFor: '14 Days',
  };
}

function AppContent() {
  const { cms } = useCms();
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    if (window.location.hash === '#/admin') return '/admin';
    if (window.location.hostname.endsWith('.github.io')) return '/';
    return window.location.pathname;
  });
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null
  );
  const [contractorToolOpen, setContractorToolOpen] = useState(false);
  const [ownerDashboardOpen, setOwnerDashboardOpen] = useState(false);
  const [proposalData, setProposalData] = useState<ProposalData>(() =>
    createInitialProposalData(cms.business.brandMonogram)
  );

  const navigateTo = useCallback((path: string) => {
    if (typeof window === 'undefined') return;
    const isSubpathOrStatic =
      window.location.hostname.endsWith('.github.io') ||
      (import.meta.env.BASE_URL === './' &&
        window.location.pathname !== '/' &&
        !window.location.pathname.startsWith('/admin'));

    if (isSubpathOrStatic) {
      window.location.hash = path === '/admin' ? '#/admin' : '';
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      if (window.location.hash === '#/admin') {
        setCurrentPath('/admin');
      } else if (window.location.hostname.endsWith('.github.io')) {
        setCurrentPath('/');
      } else {
        setCurrentPath(window.location.pathname);
      }
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const isAdminRoute =
    currentPath === '/admin' ||
    currentPath.startsWith('/admin/') ||
    currentPath.endsWith('/admin');

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = isAdminRoute
      ? `CMS Admin · ${cms.business.shortName}`
      : `${cms.business.businessName} | ${cms.business.primaryKeyword.en}`;
  }, [isAdminRoute, cms.business.businessName, cms.business.primaryKeyword.en, cms.business.shortName]);

  if (isAdminRoute) {
    return (
      <Suspense fallback={null}>
        <AdminCmsDashboard onNavigatePublic={() => navigateTo('/')} />
      </Suspense>
    );
  }

  return (
    <>
      <div
        className={`min-h-screen flex flex-col overflow-x-clip bg-[#F5F7F5] text-[#152320] ${
          contractorToolOpen ? 'print:hidden' : ''
        }`}
      >
        <Header />
        <main className="flex-1">
          <HeroSection selectedServiceId={selectedServiceId} />
          <LotEstimator />
          <SiteVisitCalendar onOpenOwnerDashboard={() => setOwnerDashboardOpen(true)} />
          <ServicesSection onSelectService={setSelectedServiceId} />
          <WorkGallery />
          <ReviewsSection />
          <FaqSection />
        </main>
        <Footer
          onOpenContractorTool={() => setContractorToolOpen(true)}
          onOpenOwnerDashboard={() => setOwnerDashboardOpen(true)}
          onOpenAdminCms={() => navigateTo('/admin')}
        />

        <Suspense fallback={null}>
          {contractorToolOpen && (
            <ContractorQuoteModal
              isOpen={contractorToolOpen}
              onClose={() => setContractorToolOpen(false)}
              proposalData={proposalData}
              onChangeProposalData={setProposalData}
            />
          )}

          {ownerDashboardOpen && (
            <OwnerDashboardModal
              isOpen={ownerDashboardOpen}
              onClose={() => setOwnerDashboardOpen(false)}
            />
          )}

          <AiReceptionistWidget />
        </Suspense>
        <CallDispatchModal />
      </div>

      {/* Dedicated Single-Page Print Target for Contractor PDF Export */}
      {contractorToolOpen && (
        <div className="hidden print:block bg-white">
          <Suspense fallback={null}>
            <ProposalDocument data={proposalData} />
          </Suspense>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <CmsProvider>
        <LanguageProvider>
          <CallProvider>
            <AppContent />
          </CallProvider>
        </LanguageProvider>
      </CmsProvider>
    </AppErrorBoundary>
  );
}
