
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HandicraftProductDetails } from "@/components/handicraft/HandicraftProductDetails";
import { IndianSportsDetails } from "@/components/indian-sports/IndianSportsDetails";

import { HANDICRAFT_PRODUCTS } from "@/content/handicraft-products";
import { INDIAN_SPORTS } from "@/content/indian-sports";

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
  const {
    stream,
    category,
    product: productSlug,
  } = await params;

  // Handicraft
  if (
    stream === "skills-craft" &&
    category === "handicraft"
  ) {
    const product = findHandicraft(productSlug);

    if (!product) {
      return {
        title: "Product Not Found",
        robots: {
          index: false,
          follow: false,
        },
      };
    }

    return {
      title: `${product.name} | Brahm Varchas Shiksha`,
      description: product.shortDescription,
      alternates: {
        canonical:
          `/knowledge-streams/skills-craft/handicraft/${product.slug}`,
      },
    };
  }

  // Indian Sports
  if (
    stream === "education" &&
    category === "indian-sports"
  ) {
    const sport = findIndianSport(productSlug);

    if (!sport) {
      return {
        title: "Sport Not Found",
        robots: {
          index: false,
          follow: false,
        },
      };
    }

    return {
      title: `${sport.name} | Brahm Varchas Shiksha`,
      description: sport.shortDescription,
      alternates: {
        canonical:
          `/knowledge-streams/education/indian-sports/${sport.slug}`,
      },
    };
  }

  return {
    title: "Product Not Found",
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function ProductPage({
  params,
}: Props) {
  const {
    stream,
    category,
    product: productSlug,
  } = await params;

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

    return (
      <HandicraftProductDetails
        product={product}
        relatedProducts={relatedProducts}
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

    return (
      <IndianSportsDetails
        product={sport}
        relatedSports={relatedSports}
      />
    );
  }

  notFound();
}
