
"use client";

import { useId, useState, type ReactNode } from "react";

import type { CourseFilterCategory } from "@/lib/lms";

import {
  AUDIENCE_OPTIONS,
  FORMAT_OPTIONS,
  LANGUAGE_OPTIONS,
  PRICE_OPTIONS,
  type CatalogQuery,
  type FacetGroup,
} from "@/lib/catalog/query";

import styles from "./FilterPanel.module.css";

const CATEGORY_PREVIEW = 6;

interface Props {
  query: CatalogQuery;
  counts: Record<FacetGroup, Record<string, number>>;
  categories: CourseFilterCategory[];
  onToggle: (group: FacetGroup, value: string) => void;
  onClear: () => void;
}

function Group({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(true);
  const id = useId();

  return (
    <fieldset className={styles.group}>
      <legend className="visually-hidden">{title}</legend>

      <button
        type="button"
        className={styles.groupHead}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={styles.groupTitle}>{title}</span>

        <span className={styles.groupToggle} aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>

      <div id={id} hidden={!open} className={styles.options}>
        {children}
      </div>
    </fieldset>
  );
}

function Option({
  label,
  count,
  checked,
  muted,
  onChange,
}: {
  label: ReactNode;
  count?: number;
  checked: boolean;
  muted?: boolean;
  onChange: () => void;
}) {
  return (
    <label className={styles.option}>
      <input
        type="checkbox"
        className={`${styles.box} ${muted ? styles.boxMuted : ""}`}
        checked={checked}
        onChange={onChange}
      />

      <span className={styles.label}>{label}</span>

      {count !== undefined && (
        <span className={styles.count}>{count}</span>
      )}
    </label>
  );
}

/**
 * Figma 1:137 "Filters sidebar".
 * OR within a group, AND across groups.
 * Category options are received dynamically from Vacademy.
 */
export function FilterPanel({
  query,
  counts,
  categories: categoryOptions,
  onToggle,
  onClear,
}: Props) {
  const [allCategories, setAllCategories] = useState(false);

  // Hide price options having zero courses.
  const visiblePrices = PRICE_OPTIONS.filter(
    (o) =>
      (counts.price[o.value] ?? 0) > 0 ||
      query.price.includes(o.value)
  );

  // Hide language options having zero courses.
  const visibleLanguages = LANGUAGE_OPTIONS.filter(
    (o) =>
      (counts.lang[o.value] ?? 0) > 0 ||
      query.lang.includes(o.value)
  );

  // Hide format options having zero courses.
  const visibleFormats = FORMAT_OPTIONS.filter(
    (o) =>
      (counts.format[o.value] ?? 0) > 0 ||
      query.format.includes(o.value)
  );

  // Dynamic categories received from Vacademy.
  const visibleCategories = categoryOptions.filter(
    (c) =>
      (counts.category[c.slug] ?? 0) > 0 ||
      query.category.includes(c.slug)
  );

  // Always show all audience options, even when count is zero.
  const visibleAudiences = AUDIENCE_OPTIONS;

  // Preserve category preview and Show all functionality.
  const displayedCategories = allCategories
    ? visibleCategories
    : visibleCategories.slice(0, CATEGORY_PREVIEW);

  return (
    <div className={styles.panel}>
      <div className={styles.head}>
        <h2 className={styles.title}>Filters</h2>

        <button
          type="button"
          className={styles.clear}
          onClick={onClear}
        >
          Clear all
        </button>
      </div>

      {/* PRICE */}
      {visiblePrices.length > 0 && (
        <Group title="PRICE">
          {visiblePrices.map((o) => (
            <Option
              key={o.value}
              label={o.label}
              count={counts.price[o.value] ?? 0}
              checked={query.price.includes(o.value)}
              onChange={() => onToggle("price", o.value)}
            />
          ))}
        </Group>
      )}

      {/* LANGUAGE */}
      {visibleLanguages.length > 0 && (
        <Group title="LANGUAGE">
          {visibleLanguages.map((o) => (
            <Option
              key={o.value}
              label={o.label}
              count={counts.lang[o.value] ?? 0}
              checked={query.lang.includes(o.value)}
              onChange={() => onToggle("lang", o.value)}
            />
          ))}
        </Group>
      )}

      {/* FORMAT */}
      {visibleFormats.length > 0 && (
        <Group title="FORMAT">
          {visibleFormats.map((o) => (
            <Option
              key={o.value}
              label={o.label}
              count={counts.format[o.value] ?? 0}
              checked={query.format.includes(o.value)}
              onChange={() => onToggle("format", o.value)}
            />
          ))}
        </Group>
      )}

      {/* DYNAMIC CATEGORY */}
      {visibleCategories.length > 0 && (
        <Group
          title={
            <>
              {"CATEGORY  ·  "}
              <span lang="hi">श्रेणी</span>
            </>
          }
        >
          {displayedCategories.map((c) => (
            <Option
              key={c.slug}
              label={
                <>
                  <span lang="hi">{c.nameHi}</span>
                  {`  ${c.nameEn}`}
                </>
              }
              count={counts.category[c.slug] ?? 0}
              checked={query.category.includes(c.slug)}
              onChange={() => onToggle("category", c.slug)}
            />
          ))}

          {visibleCategories.length > CATEGORY_PREVIEW && (
            <button
              type="button"
              className={styles.more}
              onClick={() => setAllCategories((v) => !v)}
            >
              {allCategories
                ? "− Show fewer categories"
                : `+ Show all ${visibleCategories.length} categories`}
            </button>
          )}
        </Group>
      )}

      {/* AUDIENCE */}
      <Group title="FOR">
        {visibleAudiences.map((o) => (
          <Option
            key={o.value}
            label={o.label}
            muted
            checked={query.audience.includes(o.value)}
            onChange={() => onToggle("audience", o.value)}
          />
        ))}
      </Group>
    </div>
  );
}
