
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { HandicraftProductDetails } from "@/components/handicraft/HandicraftProductDetails";
import { IndianSportsDetails } from "@/components/indian-sports/IndianSportsDetails";

import { INDIAN_SPORTS, type IndianSport } from "@/content/indian-sports";
import { HANDICRAFT_PRODUCTS, type HandicraftProduct } from "@/content/handicraft-products";
import { translateTexts } from "@/lib/google-translate";
import { getLocalizedAlternates, getSiteLocale } from "@/lib/i18n/server";
import { localizeHref } from "@/lib/i18n/dictionary";


type ProductCopy = HandicraftProduct | IndianSport;

function localizeProductHtmlLinks(html: string): string {
  return html.replace(
    /\\bhref=(["'])(\\/(?!\\/)[^"']*)\\1/gi,
    (_match, quote: string, href: string) => `href=${quote}${localizeHref(href, "hi")}${quote}`,
  );
}

async function translateProductsToHindi<T extends ProductCopy>(products: T[]): Promise<T[]> {
  const translatedProducts = products.map((product) => ({
    ...product,
    features: product.features ? [...product.features] : undefined,
  })) as T[];
  const source: string[] = [];
  const setters: Array<(value: string) => void> = [];

  products.forEach((product, productIndex) => {
    const target = translatedProducts[productIndex];
    source.push(product.name);
    setters.push((value) => { target.name = value; });
    source.push(product.shortDescription);
    setters.push((value) => { target.shortDescription = value; });
    product.features?.forEach((feature, featureIndex) => {
      source.push(feature);
      setters.push((value) => { target.features![featureIndex] = value; });
    });
  });

  try {
    const [translatedText, translatedHtml] = await Promise.all([
      translateTexts(source, { sourceLanguage: "en", targetLanguage: "hi" }),
      translateTexts(
        products.map((product) => product.description),
        { sourceLanguage: "en", targetLanguage: "hi", mimeType: "text/html" },
      ),
    ]);

    translatedText.forEach((value, index) => setters[index]?.(value));
    return translatedProducts.map((product, index) => ({
      ...product,
      description: localizeProductHtmlLinks(
        translatedHtml[index] || product.description,
      ),
    }));
  } catch (error) {
    console.warn("[stream-product] Hindi translation unavailable; showing source copy.", error);
    return products.map((product) => ({
      ...product,
      description: localizeProductHtmlLinks(product.description),
    }));
  }
}

type Props = {
  params: Promise<{
    stream: string;
    category: string;
    product: string;
  }>;
};

export const instant = false;

function findHandicraft(slug: string) {
  return HANDICRAFT_PRODUCTS.find(
    (product) => product.slug === slug
  );
}

function findIndianSport(slug: string) {
  return INDIAN_SPORTS.find(
    (sport) => sport.slug === slug
  );
}

export function generateStaticParams() {
  const handicraftParams = HANDICRAFT_PRODUCTS.map(
    (product) => ({
      stream: "skills-craft",
      category: "handicraft",
      product: product.slug,
    })
  );

  const sportsParams = INDIAN_SPORTS.map(
    (sport) => ({
      stream: "education",
      category: "indian-sports",
      product: sport.slug,
    })
  );

  return [
    ...handicraftParams,
    ...sportsParams,
  ];
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { stream, category, product: productSlug } = await params;
  const isHindi = (await getSiteLocale()) === "hi";

  if (stream === "skills-craft" && category === "handicraft") {
    const product = findHandicraft(productSlug);
    if (!product) return { title: "Product Not Found", robots: { index: false, follow: false } };

    let title = `${product.name} | Brahm Varchas Shiksha`;
    let description = product.shortDescription;
    if (isHindi) {
      try {
        [title, description] = await translateTexts([title, description], {
          sourceLanguage: "en",
          targetLanguage: "hi",
        });
      } catch (error) {
        console.warn("[stream-product] Hindi metadata translation unavailable.", error);
      }
    }
    const pathname = `/knowledge-streams/skills-craft/handicraft/${product.slug}`;
    return {
      title,
      description,
      alternates: await getLocalizedAlternates(pathname),
    };
  }

  if (stream === "education" && category === "indian-sports") {
    const sport = findIndianSport(productSlug);
    if (!sport) return { title: "Sport Not Found", robots: { index: false, follow: false } };

    let title = `${sport.name} | Brahm Varchas Shiksha`;
    let description = sport.shortDescription;
    if (isHindi) {
      try {
        [title, description] = await translateTexts([title, description], {
          sourceLanguage: "en",
          targetLanguage: "hi",
        });
      } catch (error) {
        console.warn("[stream-product] Hindi metadata translation unavailable.", error);
      }
    }
    const pathname = `/knowledge-streams/education/indian-sports/${sport.slug}`;
    return {
      title,
      description,
      alternates: await getLocalizedAlternates(pathname),
    };
  }

  return {
    title: "Product Not Found",
    robots: { index: false, follow: false },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}

async function ProductPageContent({ params }: Props) {
  const {
    stream,
    category,
    product: productSlug,
  } = await params;
  const isHindi = (await getSiteLocale()) === "hi";

  // Handicraft Detail
  if (
    stream === "skills-craft" &&
    category === "handicraft"
  ) {
    const product = findHandicraft(productSlug);

    if (!product) notFound();

    const relatedProducts = HANDICRAFT_PRODUCTS.filter(
      (item) => item.id !== product.id
    );
    const displayProducts = isHindi
      ? await translateProductsToHindi([product, ...relatedProducts])
      : [product, ...relatedProducts];

    return (
      <HandicraftProductDetails
        product={displayProducts[0] as HandicraftProduct}
        relatedProducts={displayProducts.slice(1) as HandicraftProduct[]}
        isHindi={isHindi}
      />
    );
  }

  // Indian Sports Detail
  if (
    stream === "education" &&
    category === "indian-sports"
  ) {
    const sport = findIndianSport(productSlug);

    if (!sport) notFound();

    const relatedSports = INDIAN_SPORTS.filter(
      (item) => item.id !== sport.id
    );
    const displaySports = isHindi
      ? await translateProductsToHindi([sport, ...relatedSports])
      : [sport, ...relatedSports];

    return (
      <IndianSportsDetails
        product={displaySports[0] as IndianSport}
        relatedSports={displaySports.slice(1) as IndianSport[]}
        isHindi={isHindi}
      />
    );
  }

  notFound();
}
