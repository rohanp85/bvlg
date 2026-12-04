import "server-only";

import type { FaqGroup } from "@/content/faqs";
import { translateTexts } from "@/lib/google-translate";
import { localizeHref } from "@/lib/i18n/dictionary";
import {
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import { headers } from "next/headers";

const TRANSLATABLE_PROP_KEYS = new Set([
  "title",
  "titleText",
  "titleEn",
  "titleLine",
  "titleLines",
  "titleAccent",
  "summary",
  "description",
  "excerpt",
  "formatLabel",
  "formatName",
  "text",
  "lead",
  "eyebrow",
  "intro",
  "body",
  "paragraphs",
  "quote",
  "sub",
  "signature",
  "label",
  "cta",
  "ctaLabel",
  "buttonLabel",
  "linkLabel",
  "short",
  "long",
  "caption",
  "alt",
  "role",
  "roles",
  "meta",
  "aside",
  "accent",
  "en",
  "unit",
  "placeholder",
  "success",
  "successMessage",
  "error",
  "errorMessage",
  "emptyState",
  "tagline",
  "before",
  "after",
  "subtitle",
  "includesTitle",
  "lessonsNote",
  "q",
  "a",
  "aria-label",
  "aria-description",
]);

function collectTranslatableValue(
  value: unknown,
  key: string,
  texts: Set<string>,
): void {
  if (typeof value === "string") {
    if (TRANSLATABLE_PROP_KEYS.has(key) && value.trim()) texts.add(value);
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item) => collectTranslatableValue(item, key, texts));
    return;
  }

  if (!value || typeof value !== "object" || isValidElement(value)) return;
  const record = value as Record<string, unknown>;
  if (record.hi === true || record.titleIsHindi === true) return;

  for (const [childKey, childValue] of Object.entries(record)) {
    collectTranslatableValue(childValue, childKey, texts);
  }
}

function translatePropValue(
  value: unknown,
  key: string,
  translated: Map<string, string>,
): unknown {
  if (typeof value === "string") {
    if (key === "href") return localizeHref(value, "hi");
    return TRANSLATABLE_PROP_KEYS.has(key)
      ? translated.get(value) ?? value
      : value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => translatePropValue(item, key, translated));
  }

  if (!value || typeof value !== "object" || isValidElement(value)) {
    return value;
  }

  const record = value as Record<string, unknown>;
  const preserveSourceLanguage = record.hi === true || record.titleIsHindi === true;
  const next: Record<string, unknown> = {};
  for (const [childKey, childValue] of Object.entries(value)) {
    next[childKey] =
      preserveSourceLanguage && childKey !== "href"
        ? childValue
        : translatePropValue(childValue, childKey, translated);
  }
  return next;
}

async function translateTextNodes(
  node: ReactNode,
  translated: Map<string, string>,
): Promise<ReactNode> {
  if (typeof node === "string") {
    return translated.get(node) ?? node;
  }

  if (Array.isArray(node)) {
    return Promise.all(node.map((child) => translateTextNodes(child, translated)));
  }

  if (!isValidElement(node)) return node;

  const element = node as ReactElement<Record<string, unknown>>;
  const props = element.props;

  if (props.dangerouslySetInnerHTML) return element;

  const nextProps: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (key === "children") {
      nextProps.children = await translateTextNodes(value as ReactNode, translated);
    } else {
      nextProps[key] = translatePropValue(value, key, translated);
    }
  }

  return cloneElement(element, nextProps);
}

export async function translateFaqGroupsToHindi(
  groups: FaqGroup[],
): Promise<FaqGroup[]> {
  const result = groups.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      ...item,
      a: item.a.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label: string, href: string) => `[${label}](${localizeHref(href, "hi")})`),
    })),
  }));
  const source: string[] = [];
  const apply: Array<(value: string) => void> = [];
  const add = (value: string, setter: (next: string) => void) => {
    if (!value.trim()) return;
    source.push(value);
    apply.push(setter);
  };

  result.forEach((group) => {
    add(group.title, (value) => { group.title = value; });
    add(group.short, (value) => { group.short = value; });
    add(group.unit, (value) => { group.unit = value; });
    group.items.forEach((item) => {
      add(item.q, (value) => { item.q = value; });
      const parts = item.a.split(/(\[[^\]]+\]\([^)]+\))/g);
      parts.forEach((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (match) {
          const href = localizeHref(match[2], "hi");
          add(match[1], (value) => {
            parts[index] = `[${value}](${href})`;
            item.a = parts.join("");
          });
        } else {
          add(part, (value) => {
            parts[index] = value;
            item.a = parts.join("");
          });
        }
      });
      item.a = parts.join("");
      if (item.imageAlt) add(item.imageAlt, (value) => { item.imageAlt = value; });
    });
  });

  try {
    const translated: string[] = [];
    for (let offset = 0; offset < source.length; offset += 100) {
      translated.push(...await translateTexts(source.slice(offset, offset + 100), {
        sourceLanguage: "en",
        targetLanguage: "hi",
      }));
    }
    translated.forEach((value, index) => apply[index]?.(value));
    return result;
  } catch (error) {
    console.warn("[faq] Hindi translation unavailable; showing source content.", error);
    return result;
  }
}

/**
 * Translate a plain data model before passing it to a Client Component.
 * Only allow-listed reader-facing fields are translated; IDs, slugs, dates,
 * prices, URLs and API values remain unchanged. Internal href fields are
 * prefixed with /hi. On API failure, the original copy is retained safely.
 */
export async function translateStructuredDataToHindi<T>(value: T): Promise<T> {
  const texts = new Set<string>();
  collectTranslatableValue(value, "", texts);
  const source = [...texts];
  if (!source.length) {
    return translatePropValue(value, "", new Map()) as T;
  }

  try {
    const output: string[] = [];
    for (let offset = 0; offset < source.length; offset += 100) {
      output.push(...await translateTexts(source.slice(offset, offset + 100), {
        sourceLanguage: "en",
        targetLanguage: "hi",
      }));
    }
    const translated = new Map(source.map((text, index) => [text, output[index] ?? text]));
    return translatePropValue(value, "", translated) as T;
  } catch (error) {
    console.warn("[i18n] Structured Hindi translation unavailable; keeping source copy.", error);
    return translatePropValue(value, "", new Map()) as T;
  }
}

export async function getSiteLocale(): Promise<"en" | "hi"> {
  const requestHeaders = await headers();
  return requestHeaders.get("x-site-locale") === "hi" ? "hi" : "en";
}

export async function getLocalizedAlternates(pathname: string) {
  const englishPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const hindiPath = localizeHref(englishPath, "hi");
  const locale = await getSiteLocale();

  return {
    canonical: locale === "hi" ? hindiPath : englishPath,
    languages: {
      en: englishPath,
      hi: hindiPath,
      "x-default": englishPath,
    },
  };
}

/**
 * Translate visible React text and explicitly allow-listed text props on the
 * server. Structural fields (IDs, slugs, hrefs, prices, media URLs and form
 * values) are not translated. Local internal hrefs receive the /hi prefix.
 */
export async function HindiContent({ children }: { children: ReactNode }) {
  const requestHeaders = await headers();
  if (requestHeaders.get("x-site-locale") !== "hi") return children;

  const texts = new Set<string>();
  const collect = (node: ReactNode): void => {
    if (typeof node === "string") {
      if (node.trim()) texts.add(node);
      return;
    }

    if (Array.isArray(node)) {
      node.forEach(collect);
      return;
    }

    if (!isValidElement(node)) return;
    const element = node as ReactElement<Record<string, unknown>>;
    if (element.props.dangerouslySetInnerHTML || element.props.lang === "hi") return;

    collect(element.props.children);
    for (const [key, value] of Object.entries(element.props)) {
      if (key !== "children" && key !== "dangerouslySetInnerHTML") {
        collectTranslatableValue(value, key, texts);
      }
    }
  };

  collect(children);
  const source = [...texts];
  if (!source.length) return children;

  try {
    const output: string[] = [];
    for (let offset = 0; offset < source.length; offset += 100) {
      output.push(...await translateTexts(source.slice(offset, offset + 100), {
        sourceLanguage: "en",
        targetLanguage: "hi",
      }));
    }

    const map = new Map(source.map((value, index) => [value, output[index] ?? value]));
    return await translateTextNodes(children, map);
  } catch (error) {
    console.warn("[i18n] Hindi page translation unavailable; showing source content.", error);
    return translateTextNodes(children, new Map());
  }
}
