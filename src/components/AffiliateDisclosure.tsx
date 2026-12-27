interface AffiliateDisclosureProps {
  className?: string;
}

/**
 * Compliance placeholder section for future recommended tools/affiliate links.
 */
export function AffiliateDisclosure({ className = '' }: AffiliateDisclosureProps) {
  return (
    <section
      aria-labelledby="recommended-heading"
      className={`rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 ${className}`}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 id="recommended-heading" className="font-display text-lg font-semibold text-[#0F172A]">
          Recommended
        </h2>
        <p className="text-xs text-[#64748B]">
          Disclosure: we may earn a commission if you purchase through links in this section, at no extra cost to you.
        </p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4">
          <p className="text-sm font-medium text-[#0F172A]">Scientific & Financial Calculators</p>
          <p className="mt-1 text-sm text-[#475569]">
            Reserved space for curated desk calculators suited for accounting, engineering, and exam preparation.
          </p>
          <a
            href="#"
            rel="nofollow sponsored"
            onClick={(e) => e.preventDefault()}
            className="mt-3 inline-flex min-h-[36px] items-center text-sm font-medium text-[#0F4C81] underline underline-offset-4 hover:text-[#0B3A63]"
          >
            View recommended resource
          </a>
        </div>

        <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4">
          <p className="text-sm font-medium text-[#0F172A]">Spreadsheet & Budgeting Guides</p>
          <p className="mt-1 text-sm text-[#475569]">
            Reserved space for practical study books and spreadsheet templates covering percentages and personal finance.
          </p>
          <a
            href="#"
            rel="nofollow sponsored"
            onClick={(e) => e.preventDefault()}
            className="mt-3 inline-flex min-h-[36px] items-center text-sm font-medium text-[#0F4C81] underline underline-offset-4 hover:text-[#0B3A63]"
          >
            View recommended resource
          </a>
        </div>
      </div>
    </section>
  );
}
