import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

export interface ProposalData {
  quoteNumber: string;
  issueDate: string;
  clientName: string;
  clientContact: string;
  propertyAddress: string;
  acreage: string;
  scopeOfWork: string;
  totalPrice: number;
  depositPercent: number;
  validFor: string;
}

export function formatCurrencyExact(amount: number): string {
  const safe = Number.isFinite(amount) && amount >= 0 ? amount : 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: safe % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

interface ProposalDocumentProps {
  data: ProposalData;
}

export function ProposalDocument({ data }: ProposalDocumentProps) {
  const { language, t } = useLanguage();
  const { cms } = useCms();
  const biz = cms.business;
  const c = t.contractorTool;

  const safeTotal = Math.max(0, Number(data.totalPrice) || 0);
  const safeDepositPct = Math.min(100, Math.max(0, Number(data.depositPercent) || 0));
  const depositDue = Math.round(safeTotal * (safeDepositPct / 100) * 100) / 100;
  const balanceDue = Math.max(0, Math.round((safeTotal - depositDue) * 100) / 100);
  const validDisplay = data.validFor.trim() || c.validForPlaceholder;

  const acceptanceNote =
    language === 'es'
      ? `La firma autoriza a ${biz.businessName} a programar el trabajo bajo los términos anteriores.`
      : `Acceptance authorizes ${biz.businessName} to schedule work under the terms above.`;

  return (
    <article className="bg-white text-[#152320] w-full max-w-[8.5in] mx-auto p-6 sm:p-8 border border-[#D5DFD9] print:border-0 print:p-0 print:max-w-none font-sans">
      {/* Brand Header Band */}
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b-2 border-[#2E724C]">
        <div className="flex items-start gap-3">
          {biz.logoUrl ? (
            <div className="bg-white p-1.5 rounded-lg border border-[#D5DFD9] shrink-0">
              <img
                src={resolveAssetUrl(biz.logoUrl)}
                alt={biz.businessName}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="h-10 w-auto max-w-[155px] object-contain shrink-0"
              />
            </div>
          ) : (
            <BrandMark size="lg" variant="light" />
          )}
          <div className="space-y-0.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-[#263F39] leading-none">
              {biz.businessName}
            </h1>
            <p className="text-xs text-neutral-600">
              {biz.cityState}
              {biz.phone ? ` · ${biz.phone}` : ''}
              {biz.email ? ` · ${biz.email}` : ''}
            </p>
            <p className="text-[11px] text-neutral-500">
              {c.serviceAreaPrefix}: {biz.serviceArea}
            </p>
          </div>
        </div>

        <div className="sm:text-right shrink-0 space-y-0.5">
          <p className="font-display text-xl font-bold tracking-wide text-[#2E724C] uppercase leading-none">
            {c.proposalHeading}
          </p>
          <p className="text-xs font-mono font-semibold text-[#152320] tabular-nums">
            {c.quoteNumberPrefix}
            {data.quoteNumber}
          </p>
          <p className="text-[11px] text-neutral-600 tabular-nums">
            {c.issuedLabel}: {data.issueDate} · {c.validForPrefix}: {validDisplay}
          </p>
        </div>
      </header>

      {/* Client & Property Details */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-b border-[#D5DFD9]">
        <div className="bg-[#F5F7F5] border border-[#D5DFD9] rounded-md p-3.5 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4A5D57]">
            {c.preparedForLabel}
          </p>
          <p className="text-sm font-bold text-[#152320]">
            {data.clientName.trim() || c.clientNameFallback}
          </p>
          <p className="text-xs text-[#263F39]">
            {data.clientContact.trim() || c.clientContactFallback}
          </p>
        </div>

        <div className="bg-[#F5F7F5] border border-[#D5DFD9] rounded-md p-3.5 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4A5D57]">
            {c.parcelLocationLabel}
          </p>
          <p className="text-sm font-bold text-[#152320]">
            {data.propertyAddress.trim() || c.propertyAddressFallback}
          </p>
          <p className="text-xs font-mono text-[#263F39] tabular-nums">
            {c.estimatedAreaPrefix}: {data.acreage.trim() || c.tbdLabel}
          </p>
        </div>
      </section>

      {/* Scope of Work */}
      <section className="py-4 border-b border-[#D5DFD9] space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wide text-[#152320]">
          {c.detailedScopeHeading}
        </h2>
        <div className="bg-[#F5F7F5] border border-[#D5DFD9] rounded-md p-3.5 text-xs sm:text-[13px] text-[#152320] leading-relaxed whitespace-pre-line min-h-[84px]">
          {data.scopeOfWork.trim() || c.scopeFallback}
        </div>
      </section>

      {/* Pricing & Payment Schedule */}
      <section className="py-4 border-b border-[#D5DFD9]">
        <h2 className="text-xs font-bold uppercase tracking-wide text-[#152320] mb-2.5">
          {c.quoteSummaryHeading}
        </h2>

        <div className="border border-[#D5DFD9] rounded-md overflow-hidden">
          <div className="grid grid-cols-3 divide-x divide-[#D5DFD9] bg-[#F5F7F5]">
            <div className="p-3.5">
              <p className="text-[11px] font-semibold text-[#4A5D57]">
                {c.totalQuotedPriceLabel}
              </p>
              <p className="font-display text-2xl font-bold text-[#152320] tabular-nums mt-0.5">
                {formatCurrencyExact(safeTotal)}
              </p>
            </div>

            <div className="p-3.5">
              <p className="text-[11px] font-semibold text-[#4A5D57]">
                {c.depositDuePrefix} ({safeDepositPct}%)
              </p>
              <p className="font-display text-2xl font-bold text-[#2E724C] tabular-nums mt-0.5">
                {formatCurrencyExact(depositDue)}
              </p>
            </div>

            <div className="p-3.5">
              <p className="text-[11px] font-semibold text-[#4A5D57]">
                {c.balanceUponCompletionLabel}
              </p>
              <p className="font-display text-2xl font-bold text-[#152320] tabular-nums mt-0.5">
                {formatCurrencyExact(balanceDue)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Land Clearing Standard Terms */}
      <section className="py-4 border-b border-[#D5DFD9] space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wide text-[#152320]">
          {c.standardTermsHeading}
        </h2>
        <ol className="space-y-1.5 text-[11px] text-[#263F39] leading-snug list-decimal pl-4">
          {c.standardTerms.map((term) => (
            <li key={term.title}>
              <strong className="text-[#152320]">{term.title}</strong> {term.body}
            </li>
          ))}
        </ol>
      </section>

      {/* Acceptance Signatures */}
      <footer className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
        <div className="space-y-5">
          <p className="text-[11px] text-neutral-600">{acceptanceNote}</p>
          <div className="pt-4 border-t border-neutral-400 flex justify-between text-[11px] text-neutral-600">
            <span>{c.clientSignatureLabel}</span>
            <span>{c.dateLabel}</span>
          </div>
        </div>

        <div className="space-y-5">
          <p className="text-[11px] text-neutral-600">
            {c.preparedByPrefix} {biz.ownerName} · {c.licensedContractorNote}
          </p>
          <div className="pt-4 border-t border-neutral-400 flex justify-between text-[11px] text-neutral-600">
            <span>{c.authorizedContractorLabel}</span>
            <span>
              {c.validPrefix} {validDisplay}
            </span>
          </div>
        </div>
      </footer>
    </article>
  );
}
