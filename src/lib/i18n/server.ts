import "server-only";

import type { FaqGroup } from "@/content/faqs";
import { translateTexts } from "@/lib/google-translate";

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
