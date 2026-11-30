"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const CACHE_KEY = "bv-hi-page-translations-v2";
const BATCH_SIZE = 20;
const ATTRIBUTES = ["aria-label", "placeholder", "title", "alt"] as const;
const SKIP_TAGS = new Set([
  "SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "SVG", "PATH",
  "TEXTAREA", "INPUT", "SELECT", "OPTION"
]);

type TranslationCache = Record<string, string>;

function isEnglishText(value: string): boolean {
  const text = value.trim();
  return text.length > 1 && /[A-Za-z]/.test(text) && !/^https?:\/\//i.test(text);
}

function readCache(): TranslationCache {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}") as TranslationCache;
  } catch {
    return {};
  }
}

function writeCache(cache: TranslationCache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Private browsing or storage limits: translation still works for this visit.
  }
}

/**
 * Progressive whole-page Hindi localization for routes served through /hi/*.
 * Translations are cached in the browser so returning visitors do not consume
 * Sarvam requests again. The server API also applies its own translation cache.
 */
export function HindiPageTranslator() {
  const pathname = usePathname() ?? "/";

  useEffect(() => {
    const isHindi = pathname === "/hi" || pathname.startsWith("/hi/");
    if (!isHindi) return;

    let stopped = false;
    let processing = false;
    let failed = false;
    const cache = readCache();
    const pending = new Map<string, Node[]>();
    const translatedNodes = new WeakMap<Text, string>();
    const translatedAttributes = new WeakMap<Element, Map<string, string>>();

    const rememberAttribute = (element: Element, name: string, value: string) => {
      const current = translatedAttributes.get(element) ?? new Map<string, string>();
      current.set(name, value);
      translatedAttributes.set(element, current);
    };

    const collect = (root: Node) => {
      if (root.nodeType === Node.TEXT_NODE) {
        const node = root as Text;
        const value = node.data;
        if (!node.parentElement || SKIP_TAGS.has(node.parentElement.tagName)) return;
        if (translatedNodes.get(node) === value || !isEnglishText(value)) return;
        const key = value.trim();
        if (cache[key]) {
          const start = value.match(/^\s*/)?.[0] ?? "";
          const end = value.match(/\s*$/)?.[0] ?? "";
          node.data = start + cache[key] + end;
          translatedNodes.set(node, node.data);
          return;
        }
        pending.set(key, [...(pending.get(key) ?? []), node]);
        return;
      }

      if (root instanceof Element) {
        for (const name of ATTRIBUTES) {
          const value = root.getAttribute(name);
          if (!value || !isEnglishText(value)) continue;
          const key = value.trim();
          if (cache[key]) {
            root.setAttribute(name, cache[key]);
            rememberAttribute(root, name, cache[key]);
          } else {
            pending.set(key, [...(pending.get(key) ?? []), root]);
          }
        }
        if (SKIP_TAGS.has(root.tagName)) return;
      }

      root.childNodes.forEach(collect);
    };

    const localizeLinks = () => {
      document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]').forEach((anchor) => {
        const href = anchor.getAttribute("href");
        if (!href || href.startsWith("/hi") || href.startsWith("/api/") ||
            href.startsWith("/_next/") || href.startsWith("/#") ||
            /\.(png|jpe?g|webp|svg|pdf|zip|ico|woff2?)($|\?)/i.test(href)) return;
        if (!anchor.dataset.bvOriginalHref) anchor.dataset.bvOriginalHref = href;
        anchor.setAttribute("href", href === "/" ? "/hi" : "/hi" + href);
      });
    };

    const translatePending = async () => {
      if (processing || failed || stopped) return;
      processing = true;
      try {
        while (pending.size && !stopped) {
          const entries = Array.from(pending.entries()).slice(0, BATCH_SIZE);
          entries.forEach(([key]) => pending.delete(key));
          const texts = entries.map(([key]) => key);
          const response = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texts }),
          });
          if (!response.ok) throw new Error("Hindi translation service is temporarily unavailable");
          const result = await response.json() as { translations?: unknown };
          if (!Array.isArray(result.translations) || result.translations.length !== entries.length) {
            throw new Error("Invalid translation response");
          }
          let batchHasUntranslatedText = false;
          result.translations.forEach((translated, index) => {
            if (typeof translated !== "string" || !translated.trim()) {
              batchHasUntranslatedText = true;
              return;
            }
            const [key, nodes] = entries[index];
            if (translated.trim() === key && isEnglishText(key)) {
              batchHasUntranslatedText = true;
              return;
            }
            cache[key] = translated;
            for (const node of nodes) {
              if (!node.isConnected) continue;
              if (node.nodeType === Node.TEXT_NODE) {
                const textNode = node as Text;
                const original = textNode.data;
                const start = original.match(/^\s*/)?.[0] ?? "";
                const end = original.match(/\s*$/)?.[0] ?? "";
                textNode.data = start + translated + end;
                translatedNodes.set(textNode, textNode.data);
              } else if (node instanceof Element) {
                for (const name of ATTRIBUTES) {
                  if (node.getAttribute(name)?.trim() === key) {
                    node.setAttribute(name, translated);
                    rememberAttribute(node, name, translated);
                  }
                }
              }
            }
          });
          writeCache(cache);
          if (batchHasUntranslatedText) {
            throw new Error("Some text could not be translated; remaining text will keep its English fallback.");
          }
        }
      } catch (error) {
        failed = true;
        console.warn("[Hindi localization] Showing original text where translation is unavailable.", error);
      } finally {
        processing = false;
      }
    };

    collect(document.body);
    localizeLinks();
    void translatePending();

    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "childList") record.addedNodes.forEach(collect);
        if (record.type === "characterData") collect(record.target);
        if (record.type === "attributes" && record.target instanceof Element) collect(record.target);
      }
      localizeLinks();
      void translatePending();
    });

    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...ATTRIBUTES],
    });

    return () => {
      stopped = true;
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
