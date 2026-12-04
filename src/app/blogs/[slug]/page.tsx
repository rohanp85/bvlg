
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { PostToc } from "@/components/blog-post/PostToc";
import { ReadingProgress } from "@/components/blog-post/ReadingProgress";
import { ShareRail } from "@/components/blog-post/ShareRail";
import { BlogCard, formatPostDate } from "@/components/blogs/BlogCard";
import { SidebarAppCta } from "@/components/courses/SidebarAppCta";
import { BLOG_SIDEBAR_CTA } from "@/content/blog-sidebar";
import {
  getBlogPost,
  getBlogPosts,
  translateBlogPostToHindi,
  headingsOf,
  newestFirst,
  readMinutes,
  type BlogBlock,
  type BlogInline,
  type BlogPost,
} from "@/lib/blog";
import { isRemote, languagesLabel } from "@/lib/format";
import { getCatalogCourse } from "@/lib/lms";
import styles from "@/components/blog-post/BlogPost.module.css";
import { BLOG_AUTHOR } from "@/content/blog-author";
import { localizeHref } from "@/lib/i18n/dictionary";
import { getLocalizedAlternates } from "@/lib/i18n/server";
import { translateTexts } from "@/lib/google-translate";

export const instant = false;

export async function generateStaticParams() {
  const { posts } = await getBlogPosts();
  const slugs = posts
    .filter((post) => post.body?.length)
    .map((post) => ({ slug: post.slug }));

  return slugs.length ? slugs : [{ slug: "__none__" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) return {};

  let title = post.title;
  let description = post.excerpt;
  const isHindi = (await headers()).get("x-site-locale") === "hi";
  if (isHindi) {
    try {
      [title, description] = await translateTexts([title, description], {
        sourceLanguage: "en",
        targetLanguage: "hi",
      });
    } catch (error) {
      console.warn("[blog] Hindi metadata translation unavailable.", error);
    }
  }

  return {
    title,
    description,
    alternates: await getLocalizedAlternates(`/blogs/${post.slug}`),
    openGraph: {
      type: "article",
      title,
      description,
      images: [post.leadImage ?? post.thumbnail].filter(Boolean),
    },
  };
}

const LANG = {
  en: "English",
  hi: "हिन्दी",
} as const;

const STREAM_LABELS_HI: Record<string, string> = {
  "scriptures-texts": "शास्त्र एवं ग्रंथ",
  "orbiting-bharat": "भारत की परिक्रमा",
  education: "शिक्षा",
  "health-ayurveda": "स्वास्थ्य एवं आयुर्वेद",
  "virtue-civilisation": "सद्गुण एवं सभ्यता",
  "skills-craft": "कौशल एवं शिल्प",
};

const STREAM_LABELS: Record<string, string> = {
  "scriptures-texts": "Scriptures & Texts",
  "orbiting-bharat": "Orbiting Bharat",
  education: "Education",
  "health-ayurveda": "Health & Ayurveda",
  "virtue-civilisation": "Virtue & Civilisation",
  "skills-craft": "Skills & Craft",
};

function InlineContent({ children }: { children: BlogInline[] }) {
  return (
    <>
      {children.map((child, index) => {
        if (child.type === "link") {
          const isExternal = /^(https?:\/\/|mailto:|tel:)/i.test(child.href);

          return (
            <a
              key={index}
              href={child.href}
              target={isExternal && /^https?:\/\//i.test(child.href) ? "_blank" : undefined}
              rel={isExternal && /^https?:\/\//i.test(child.href) ? "noopener noreferrer" : undefined}
            >
              {child.text}
            </a>
          );
        }

        return <span key={index}>{child.text}</span>;
      })}
    </>
  );
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className={styles.p}>
          {block.children?.length ? (
            <InlineContent>{block.children}</InlineContent>
          ) : (
            block.text
          )}
        </p>
      );

    case "h2":
      return (
        <h2 id={block.id} className={styles.h2}>
          {block.text}
        </h2>
      );

    case "verse":
      return (
        <figure className={styles.verse}>
          <blockquote className={styles.verseLines}>
            {block.lines.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </blockquote>
          {block.source && (
            <figcaption className={styles.caption}>
              {block.source}
            </figcaption>
          )}
        </figure>
      );

    case "figure":
      return (
        <figure className={styles.figure}>
          <span className={styles.figureImg}>
            <Image
              src={block.src}
              unoptimized={isRemote(block.src)}
              alt={block.alt ?? ""}
              fill
              sizes="(max-width: 1023px) 100vw, 720px"
            />
          </span>
          {block.caption && (
            <figcaption className={styles.caption}>
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "pullquote":
      return (
        <blockquote className={styles.pull}>
          <p>{block.text}</p>
        </blockquote>
      );

    case "list":
      return (
        <ul className={styles.list}>
          {block.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      );
  }
}

/** Two other posts: same stream first, then the newest. */
/** Show only posts from the same stream. */
function keepReading(post: BlogPost, posts: BlogPost[]): BlogPost[] {
  if (!post.stream) return [];

  return newestFirst(
    posts.filter(
      (item) =>
        item.slug !== post.slug &&
        Boolean(item.href) &&
        item.stream === post.stream,
    ),
  ).slice(0, 2);
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  let post = await getBlogPost(slug);

  if (!post) notFound();

  const requestHeaders = await headers();
  const isHindi = requestHeaders.get("x-site-locale") === "hi";
  const localHref = (href: string) => localizeHref(href, isHindi ? "hi" : "en");
  if (isHindi) {
    post = await translateBlogPostToHindi(post);
  }

  const { posts } = await getBlogPosts();

  const translation = post.translationSlug
    ? posts.find(
        (item) => item.slug === post.translationSlug && item.href,
      )
    : undefined;

  const other = post.language === "en" ? "hi" : "en";
  let authorRole = BLOG_AUTHOR.role;
  let authorBio = BLOG_AUTHOR.bio;
  let sidebarEyebrow = BLOG_SIDEBAR_CTA?.eyebrow ?? "";
  let sidebarButton = BLOG_SIDEBAR_CTA?.button ?? "";
  if (isHindi) {
    try {
      [authorRole, authorBio, sidebarEyebrow, sidebarButton] = await translateTexts(
        [authorRole, authorBio, sidebarEyebrow, sidebarButton],
        { sourceLanguage: "en", targetLanguage: "hi" },
      );
    } catch (error) {
      console.warn("[blog] Hindi author/CTA copy translation unavailable.", error);
    }
  }
  const headings = headingsOf(post.body).map((heading) => ({
    id: heading.id,
    text: heading.text,
  }));
  const minutes = readMinutes(post);
  const related = keepReading(post, posts);
  const ctaCourse = BLOG_SIDEBAR_CTA
    ? await getCatalogCourse(BLOG_SIDEBAR_CTA.courseSlug)
    : null;
  const ctaOpen = ctaCourse && ctaCourse.availability !== "closed";
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    inLanguage: post.language,
    author: {
      "@type": "Person",
      name: post.author,
    },
    ...(post.date ? { datePublished: post.date } : {}),
    ...(post.leadImage || post.thumbnail
      ? { image: `${site}${post.leadImage ?? post.thumbnail}` }
      : {}),
    url: `${site}/blogs/${post.slug}`,
    publisher: {
      "@type": "Organization",
      name: "Brahm Varchas",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <ReadingProgress targetId="post-body" />

      <header
        className={styles.head}
        lang={post.language === "hi" ? "hi" : undefined}
      >
        <nav aria-label={isHindi ? "ब्रेडक्रम्ब" : "Breadcrumb"} className={styles.crumbs}>
          <Link href={localHref("/")}>{isHindi ? "मुख्य पृष्ठ" : "Home"}</Link>
          <span aria-hidden="true">/</span>
         
         
          <Link href={localHref("/blogs")}>{isHindi ? "लेख" : "Blogs"}</Link>
        </nav>

        {/* <p className={styles.eyebrow}>
          {`BLOGS · ${post.language === "hi" ? "HINDI" : "ENGLISH"}`}
        </p> */}

        <h1 className={styles.h1}>{post.title}</h1>
        <p className={styles.summary}>{post.excerpt}</p>

       
<div className={styles.translate} role="group" aria-label={isHindi ? "भाषा चुनें" : "Translate"}>
  <span className={styles.translateLabel}>{isHindi ? "अनुवाद:" : "Translate:"}</span>

  {(["en", "hi"] as const).map((language) => {
    const isCurrentLanguage = language === post.language;

    const targetLanguage = language === "hi" ? "hi" : "en";

    const pageUrl = `https://brahmvarchas.org/blogs/${post.slug}`;

    const googleTranslateUrl =
      `https://translate.google.com/translate?sl=auto&tl=${targetLanguage}&u=${encodeURIComponent(pageUrl)}`;

    if (isCurrentLanguage) {
      return (
        <span
          key={language}
          className={`${styles.translateOpt} ${styles.translateOn}`}
          aria-current="true"
          lang={language}
        >
          {LANG[language]}
        </span>
      );
    }

    if (translation) {
      return (
        <Link
          key={language}
          href={other === "hi" ? localizeHref(`/blogs/${translation.slug}`, "hi") : `/blogs/${translation.slug}`}
          className={styles.translateOpt}
          lang={language}
        >
          {LANG[language]}
        </Link>
      );
    }

    return (
      <a
        key={language}
        href={googleTranslateUrl}
        className={styles.translateOpt}
        lang={language}
        target="_blank"
        rel="noopener noreferrer"
        title={`Translate this article into ${LANG[language]} using Google Translate`}
      >
        {LANG[language]}
      </a>
    );
  })}
</div>

      </header>

      {post.leadImage && (
        <div className={styles.lead}>
          <span className={styles.leadImg}>
            <Image
              src={post.leadImage}
              unoptimized={isRemote(post.leadImage)}
              alt=""
              fill
              preload
              sizes="(max-width: 1199px) 100vw, 1110px"
            />
          </span>
          {post.imageCredit && (
            <p className={styles.caption}>{post.imageCredit}</p>
          )}
        </div>
      )}

      <div className={styles.body}>
        <div className={`wrap ${styles.bodyInner}`}>
          <ShareRail title={post.title} url={`${site}/blogs/${post.slug}`} />

          <article
            id="post-body"
            className={styles.article}
            lang={post.language === "hi" ? "hi" : undefined}
          >
            {post.body!.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </article>

          <aside className={styles.sidebar} aria-label="About this post">
            {ctaOpen && (
              <div className={styles.cta}>
                <p className={styles.ctaEyebrow}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/figma/live-dot.svg"
                    alt=""
                    width={8}
                    height={8}
                  />
                  {sidebarEyebrow}
                </p>

                <p
                  className={styles.ctaTitle}
                  lang={ctaCourse.titleIsHindi ? "hi" : undefined}
                >
                  {ctaCourse.title}
                </p>

                <p className={styles.ctaMeta}>
                  {[
                    (isHindi ? "लाइव सत्र" : "Live session"),
                    languagesLabel(ctaCourse.languages),
                    (isHindi ? "तिथियाँ शीघ्र घोषित होंगी" : "Dates TBA"),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>

                <Link
                  href={localHref(`/courses/${ctaCourse.slug}`)}
                  className={styles.ctaBtn}
                >
                  {sidebarButton}&nbsp; →
                </Link>
              </div>
            )}

            {headings.length > 0 && <PostToc items={headings} />}

            <section className={styles.author} aria-labelledby="author-title">
  <p id="author-title" className={styles.sideEyebrow}>
    {isHindi ? "लेखक" : "WRITTEN BY"}
  </p>

  <div className={styles.authorRow}>
    <span className={styles.authorPhoto}>
      <Image
        src={BLOG_AUTHOR.photo}
        alt={BLOG_AUTHOR.name}
        width={56}
        height={56}
        sizes="56px"
      />
    </span>

    <div className={styles.authorName}>
      <p className={styles.name}>{BLOG_AUTHOR.name}</p>

      <p className={styles.role}>{authorRole}</p>
    </div>
  </div>

  <p className={styles.bio}>{authorBio}</p>

  <Link
    href={localHref(`/blogs?author=${encodeURIComponent(BLOG_AUTHOR.name)}`)}
    className={styles.more}
  >
    {isHindi ? `${BLOG_AUTHOR.name} के और लेख` : `More from ${BLOG_AUTHOR.name}`}&nbsp; →
  </Link>
</section>

            <section className={styles.about} aria-labelledby="about-post-title">
              <p id="about-post-title" className={styles.sideEyebrow}>
                {isHindi ? "इस लेख के बारे में" : "ABOUT THIS POST"}
              </p>

              <dl className={styles.facts}>
                {post.date && (
                  <div>
                    <dt>{isHindi ? "प्रकाशित" : "Published"}</dt>
                    <dd>{formatPostDate(post.date)}</dd>
                  </div>
                )}

                {minutes && (
                  <div>
                    <dt>{isHindi ? "पढ़ने का समय" : "Read time"}</dt>
                    <dd>{isHindi ? `${minutes} मिनट` : `${minutes} min`}</dd>
                  </div>
                )}

                <div>
                  <dt>{isHindi ? "भाषा" : "Language"}</dt>
                  <dd>
                    {post.language === "hi" ? (
                      <span lang="hi">हिन्दी</span>
                    ) : (
                      "English"
                    )}

                    {translation && (
                      <>
                        {" · "}
                        {other === "hi" ? (
                          <span lang="hi">हिन्दी</span>
                        ) : (
                          "English"
                        )}
                        {isHindi ? " उपलब्ध" : " available"}
                      </>
                    )}
                  </dd>
                </div>

<div>
  <dt>{isHindi ? "ज्ञान धारा" : "Knowledge Stream"}</dt>
  <dd>
    {post.stream
      ? (isHindi ? STREAM_LABELS_HI[post.stream] ?? STREAM_LABELS[post.stream] : STREAM_LABELS[post.stream]) ?? post.stream
      : "—"}
  </dd>
</div>
              </dl>
            </section>

            {post.tags && post.tags.length > 0 && (
              <section className={styles.tags} aria-labelledby="tags-title">
                <p id="tags-title" className={styles.sideEyebrow}>
                  {isHindi ? "टैग" : "TAGS"}
                </p>

                <ul className={styles.tagList}>
                  {post.tags.map((tag) => (
                    <li key={tag}>
                      <Link
                        href={localHref(`/blogs?tag=${encodeURIComponent(tag)}`)}
                        className={styles.tag}
                        lang={/[ऀ-ॿ]/.test(tag) ? "hi" : undefined}
                      >
                        {tag}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <SidebarAppCta />
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section className={styles.related} aria-labelledby="related-title">
          <div className={`wrap ${styles.relatedInner}`}>
            <div className={styles.relatedHead}>
              <h2 id="related-title" className={styles.relatedTitle}>
                {isHindi ? "आगे पढ़ें" : "Keep reading"}
              </h2>

              <Link href={localHref("/blogs")} className={styles.allLink}>
                {isHindi ? "सभी लेख" : "All blogs"}&nbsp; →
              </Link>
            </div>

            <ul className={styles.relatedGrid}>
              {related.map((relatedPost) => (
                <li key={relatedPost.slug}>
                  <BlogCard post={relatedPost} showStream />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
