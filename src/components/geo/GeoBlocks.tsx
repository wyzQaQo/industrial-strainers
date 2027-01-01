import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export interface GeoAnswerLeadProps {
  children: ReactNode;
}

export function GeoAnswerLead({ children }: GeoAnswerLeadProps) {
  return (
    <p data-geo="answer-lead" className="text-lg leading-relaxed text-sub">
      {children}
    </p>
  );
}

export interface GeoInlineLeadLinkProps {
  slug: string;
  anchor: string;
}

/**
 * Inline internal link rendered inside the first or second paragraph of a
 * product / landing page. Anchors are short product phrases (never generic
 * "View specifications" callouts and never whole card copy), so the link reads
 * naturally inside the surrounding sentence.
 */
export function GeoInlineLeadLink({ slug, anchor }: GeoInlineLeadLinkProps) {
  return (
    <Link
      href={`/products/${slug}`}
      className="lead-link"
      aria-label={anchor}
    >
      {anchor}
    </Link>
  );
}

export interface GeoLeadLinksProps {
  slugs: string[];
  anchors: string[];
  /** Localized lead-in phrase, e.g. "Related models:" */
  intro: string;
  /** Localized conjunction between the last two links, e.g. "and" */
  conjunction: string;
  /** Optional singular lead-in used when only one link is rendered. */
  introOne?: string;
}

/**
 * Renders a short, readable list of inline product links appended to a lead
 * paragraph, e.g. "Related models: <a>316L duplex basket strainer</a> and
 * <a>high-pressure Y-strainer</a>." Links are real product routes and each
 * anchor is a short product phrase.
 */
export function GeoLeadLinks({
  slugs,
  anchors,
  intro,
  conjunction,
  introOne,
}: GeoLeadLinksProps) {
  return (
    <span className="lead-links">
      {slugs.length > 1 ? (
        <>
          {" "}
          {intro}{" "}
        </>
      ) : introOne ? (
        <>
          {" "}
          {introOne}{" "}
        </>
      ) : (
        " "
      )}
      {slugs.map((slug, index) => {
        const anchor = anchors[index] ?? slug;
        return (
          <span key={slug}>
            {index > 0
              ? index === slugs.length - 1
                ? ` ${conjunction} `
                : ", "
              : null}
            <GeoInlineLeadLink slug={slug} anchor={anchor} />
          </span>
        );
      })}
    </span>
  );
}

export interface GeoSpecRow {
  label: string;
  value: string;
}

export interface GeoSpecTableProps {
  caption: string;
  rows: GeoSpecRow[];
}

export function GeoSpecTable({ caption, rows }: GeoSpecTableProps) {
  return (
    <table data-geo="spec-table" className="w-full text-sm">
      <caption className="sr-only">{caption}</caption>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className="border-b border-subtle last:border-0">
            <th
              scope="row"
              className="py-2.5 pe-4 text-start font-medium text-sub align-top"
            >
              {row.label}
            </th>
            <td className="py-2.5 text-primary text-start">{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export interface GeoUseCase {
  scenario: string;
  detail: string;
}

export interface GeoUseCasesProps {
  items: GeoUseCase[];
}

export function GeoUseCases({ items }: GeoUseCasesProps) {
  return (
    <ul data-geo="use-cases" className="space-y-3">
      {items.map((item) => (
        <li key={item.scenario} className="flex gap-3">
          <span aria-hidden="true" className="text-accent">
            &bull;
          </span>
          <span>
            <strong className="font-semibold text-primary">
              {item.scenario}:
            </strong>{" "}
            <span className="text-sub">{item.detail}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export interface GeoComparisonRow {
  dimension: string;
  ours: string;
  alternative: string;
}

export interface GeoComparisonProps {
  caption: string;
  rows: GeoComparisonRow[];
  oursLabel: string;
  alternativeLabel: string;
}

export function GeoComparison({
  caption,
  rows,
  oursLabel,
  alternativeLabel,
}: GeoComparisonProps) {
  return (
    <table data-geo="comparison" className="w-full text-sm">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-subtle">
          <th scope="col" className="py-2.5 pe-4 text-start font-medium text-sub">
            &nbsp;
          </th>
          <th scope="col" className="py-2.5 pe-4 text-start font-semibold text-accent">
            {oursLabel}
          </th>
          <th scope="col" className="py-2.5 text-start font-medium text-sub">
            {alternativeLabel}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.dimension} className="border-b border-subtle last:border-0">
            <th scope="row" className="py-2.5 pe-4 text-start font-medium text-sub align-top">
              {row.dimension}
            </th>
            <td className="py-2.5 pe-4 text-primary align-top text-start">{row.ours}</td>
            <td className="py-2.5 text-sub align-top text-start">{row.alternative}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
