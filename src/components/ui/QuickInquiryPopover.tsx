"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { companyInfo } from "@/data/navigation";

export default function QuickInquiryPopover() {
  const t = useTranslations("quickInquiry");
  const popoverId = useId();

  return (
    <div className="fixed bottom-6 end-6 z-50">
      <button
        type="button"
        popoverTarget={popoverId}
        popoverTargetAction="toggle"
        aria-label={t("triggerAria")}
        className="btn-tech btn-primary shadow-xl flex items-center gap-2.5 !px-4 !py-3"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <span>{t("trigger")}</span>
      </button>

      <div
        id={popoverId}
        popover="auto"
        className="quick-inquiry-popover"
        role="dialog"
        aria-labelledby={`${popoverId}-title`}
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <p className="text-label !text-[0.7rem] mb-1">{t("eyebrow")}</p>
            <h2 id={`${popoverId}-title`} className="text-base font-bold text-primary">
              {t("title")}
            </h2>
          </div>
          <button
            type="button"
            popoverTarget={popoverId}
            popoverTargetAction="hide"
            aria-label={t("close")}
            className="text-muted hover:text-primary px-1.5 py-0.5 border border-subtle text-xs"
          >
            &times;
          </button>
        </div>

        <p className="text-sub mb-4">{t("subtitle")}</p>

        <div className="flex flex-col gap-2.5">
          <a
            href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent("Hello PUREFLOW Engineering, I need a strainer / liquid cooling quotation.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tech justify-start bg-[#163828] border-[#25D366]/50 hover:border-[#25D366] !py-2.5 !px-3.5"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center bg-[#25D366] text-[#06121a] font-bold text-[10px] shrink-0">
              WA
            </span>
            <span dir="ltr" className="text-xs font-semibold text-primary">
              {t("whatsappCta")}
            </span>
          </a>

          <a
            href={`mailto:${companyInfo.email}?subject=${encodeURIComponent("Technical RFQ — PUREFLOW Industrial Strainers")}`}
            className="btn-tech justify-start !py-2.5 !px-3.5"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center border border-accent text-accent font-bold text-[10px] shrink-0">
              @
            </span>
            <span dir="ltr" className="text-xs font-semibold text-primary">
              {t("emailCta")}
            </span>
          </a>

          <Link
            href="/contact"
            className="btn-tech btn-primary justify-center !py-2.5 mt-1"
          >
            {t("formCta")}
          </Link>
        </div>
      </div>
    </div>
  );
}
