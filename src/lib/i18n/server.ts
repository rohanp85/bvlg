import "server-only";

import type { FaqGroup } from "@/content/faqs";
import { translateTexts } from "@/lib/google-translate";
import { cloneElement, isValidElement, type ReactNode } from "react";
import { headers } from "next/headers";

export async function translateFaqGroupsToHindi(groups: FaqGroup[]): Promise<FaqGroup[]> {
  const result = groups.map((group) => ({
    ...group,
    title: group.title,
    short: group.short,
    unit: group.unit,
    items: group.items.map((item) => ({ ...item })),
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
      // Translate prose and link labels independently so hrefs remain exact.
      const parts = item.a.split(/(\[[^\]]+\]\([^)]+\))/g);
      parts.forEach((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (match) {
          add(match[1], (value) => { parts[index] = `[${value}](${match[2]})`; item.a = parts.join(""); });
        } else {
          add(part, (value) => { parts[index] = value; item.a = parts.join(""); });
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
    return groups;
  }
}


async function translateTextNodes(node: ReactNode, translated: Map<string, string>): Promise<ReactNode> {
  if (typeof node === "string") {
    return translated.get(node) ?? node;
  }
  if (Array.isArray(node)) {
    return Promise.all(node.map((child) => translateTextNodes(child, translated)));
  }
  if (!isValidElement(node)) return node;

  const element = node as React.ReactElement<{ children?: ReactNode; dangerouslySetInnerHTML?: unknown }>;
  if (element.props.dangerouslySetInnerHTML || element.props.children === undefined) return element;
  const children = await translateTextNodes(element.props.children, translated);
  return cloneElement(element, undefined, children);
}

/** Wrap server-rendered page content; only visible text nodes are translated. */
export async function HindiContent({ children }: { children: ReactNode }) {
  const requestHeaders = await headers();
  if (requestHeaders.get("x-site-locale") !== "hi") return children;

  const texts = new Set<string>();
  const collect = (node: ReactNode): void => {
    if (typeof node === "string") {
      if (node.trim()) texts.add(node);
    } else if (Array.isArray(node)) {
      node.forEach(collect);
    } else if (isValidElement(node)) {
      const element = node as React.ReactElement<{ children?: ReactNode; dangerouslySetInnerHTML?: unknown }>;
      if (!element.props.dangerouslySetInnerHTML) collect(element.props.children);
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
    return children;
  }
}
