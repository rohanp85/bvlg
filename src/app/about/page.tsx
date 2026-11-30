import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { headers } from "next/headers";
import Link from "next/link";
import { Beliefs } from "@/components/about/Beliefs";
import { FlipCards } from "@/components/about/FlipCards";
import { StoryVideo } from "@/components/about/StoryVideo";
import s from "@/components/about/About.module.css";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { ABOUT } from "@/content/about";
import { coursePrice } from "@/lib/format";
import { getCatalogCourse } from "@/lib/lms";
import { translateContentToHindi } from "@/lib/translation/content";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Brahm Varchas brings knowledge-rich e-learning rooted in the Indian Knowledge Systems to today's learners. Translate Knowledge. Transform Society.",
  alternates: { canonical: "/about" },
};

function Eyebrow({ children, ruleAfter = false }: { children: React.ReactNode; ruleAfter?: boolean }) {
  return (
    <p className={s.eyebrow}>
      <span className={s.rule} aria-hidden="true" />
      {children}
      {ruleAfter && <span className={s.rule} aria-hidden="true" />}
    </p>
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** About Us (Figma 124:1671 "About Us – v6 (final)"). */
async function AboutContent() {
  const isHindi = (await headers()).get("x-bv-locale") === "hi";
  const content = isHindi ? await translateContentToHindi(ABOUT) : ABOUT;
  const { hero, who, why, how, serve, people, beliefs, curious, video } = content;
  const sourceLesson = await getCatalogCourse(how.lesson.slug);
  const lesson = isHindi && sourceLesson ? await translateContentToHindi(sourceLesson) : sourceLesson;
  const lessonHref = `/courses/${how.lesson.slug}`;

  return (
    <>
      <section className={s.hero} aria-labelledby="about-title">
        <div className={`wrap ${s.heroInner}`}>
          <div className={s.heroCopy}>
            <Eyebrow ruleAfter>{hero.eyebrow}</Eyebrow>
            <h1 id="about-title" className={s.h1}>
              <span>{hero.title}</span>
              <span className={s.h1Accent}>{hero.accent}</span>
            </h1>
            <p className={s.heroLead}>{hero.lead}</p>
            <div className={s.actions}>
              <ButtonLink href="/courses">Explore Courses</ButtonLink>
              <ButtonLink href="/contact#rp-workshop" variant="secondary">
                Partner with Us
              </ButtonLink>
            </div>
          </div>
          <figure className={s.heroArt}>
            <div className={s.heroArtImg}>
              <Image src={hero.artwork} alt={hero.artworkAlt} fill priority sizes="(max-width: 1023px) 100vw, 557px" />
            </div>
            <figcaption lang="hi" className={s.heroCaption}>
              {hero.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={s.who} aria-labelledby="who-title">
        <div className={`wrap ${s.whoInner}`}>
          <div className={s.whoSide}>
            <Eyebrow>{who.eyebrow}</Eyebrow>
            <h2 id="who-title" className={s.h2}>
              {who.title}
            </h2>
            <div className={s.collage} aria-hidden="true">
              <div className={s.collageInner}>
                {who.collage.map((c, i) => (
                  <div key={c.src} className={`${s.cImg} ${[s.c1, s.c2, s.c3][i]}`}>
                    <Image src={c.src} alt="" fill sizes="260px" />
                  </div>
                ))}
                {who.collage.map((c, i) => (
                  <span key={c.tag} className={`${s.qtag} ${[s.q1, s.q2, s.q3][i]}`}>
                    {c.tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className={s.whoBody}>
            <p className={s.whoIntro}>{who.intro}</p>
            <p className={s.whoText}>{who.body}</p>
            <dl className={s.facts}>
              {who.facts.map((f) => (
                <div key={f.label} className={s.fact} style={{ flexDirection: "column-reverse", justifyContent: "flex-end" }}>
                  <dt className={s.factLabel}>{f.label}</dt>
                  <dd className={s.factValue}>
                    {f.value}
                    {f.valueHi && <span lang="hi">{f.valueHi}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className={s.why} aria-labelledby="why-title">
        <div className={`wrap ${s.whyInner}`}>
          <header className={`${s.center} ${s.whyHead}`}>
            <p className={s.eyebrow}>{why.eyebrow}</p>
            <h2 id="why-title" className={s.h2}>
              {why.title}
            </h2>
            <p className={s.whyLead}>{why.lead}</p>
          </header>
          <div className={s.bridge}>
            <div className={`${s.end} ${s.endSource}`}>
              <p className={s.endEyebrow}>{why.source.eyebrow}</p>
              <h3 className={s.endTitle}>{why.source.title}</h3>
              <ul className={s.endList}>
                {why.source.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className={s.bridgeMid}>
              <p className={s.bridgeTag}>{why.bridgeLabel}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/figma/about-bridge.svg" alt="" className={s.bridgeSvg} />
            </div>
            <div className={`${s.end} ${s.endLearner}`}>
              <p className={s.endEyebrow}>{why.learner.eyebrow}</p>
              <h3 className={s.endTitle}>{why.learner.title}</h3>
              <ul className={s.endList}>
                {why.learner.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className={s.principles}>
            {why.principles.map((p) => (
              <div key={p.title} className={s.principle}>
                <h3 className={s.principleTitle}>{p.title}</h3>
                <p className={s.principleText}>{p.text}</p>
                {p.badge && (
                  <div className={s.badge}>
                   <span className={s.emblem} aria-hidden="true">
  {p.badge.image ? (
    <Image
      src={p.badge.image}
      alt=""
      fill
      sizes="88px"
      style={{ objectFit: "cover" }}
    />
  ) : (
    <span lang="hi">{p.badge.emblem}</span>
  )}
</span>
                    <p>
                      <span className={s.badgeLabel} style={{ display: "block" }}>
                        {p.badge.label}
                      </span>
                      <span className={s.badgeName}>{p.badge.name}</span>
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.how} aria-labelledby="how-title">
        <div className={`wrap ${s.howInner}`}>
          <div className={s.splitHead}>
            <p className={`${s.eyebrow} ${s.splitLabel}`}>{how.eyebrow}</p>
            <div className={s.splitBody}>
              <h2 id="how-title" className={s.h2}>
                {how.title}
              </h2>
              <p className={s.leadRust}>{how.lead}</p>
            </div>
          </div>
          <ol className={s.journey}>
            <li className={`${s.jCard} ${s.jSource}`}>
              <p className={s.jLabel}>1  ·  The source</p>
              <p lang="hi" className={s.jVerse}>
                {how.source.verse.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </p>
              <p className={s.jCite}>{how.source.cite}</p>
            </li>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/about-connector.svg" alt="" className={s.connector} />
            <li className={`${s.jCard} ${s.jMeaning}`}>
              <p className={s.jLabel}>2  ·  The meaning</p>
              <p className={s.jQuote}>{how.meaning.quote}</p>
              <p className={s.jNote}>{how.meaning.note}</p>
            </li>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/about-connector.svg" alt="" className={s.connector} />
            <li className={`${s.jCard} ${s.jLesson}`}>
              <Link href={lessonHref} style={{ display: "contents" }}>
                <div className={s.jLessonImg}>
                  <Image src={how.lesson.image} alt="" fill sizes="(max-width: 767px) 100vw, 260px" />
                </div>
                <div className={s.jLessonBody}>
                  <p className={s.jLabel}>3  ·  The lesson</p>
                  <p className={s.jLessonTitle}>{lesson?.title ?? "Principles of wellness for maintaining health"}</p>
                  {lesson && (
                    <p className={s.jLessonMeta}>
                      {lesson.formatLabel}  ·  {lesson.languages[0] === "hi" ? "Hindi" : "English"}  ·  {coursePrice(lesson)}
                    </p>
                  )}
                  <span className={s.progress} aria-hidden="true">
                    <span />
                  </span>
                </div>
              </Link>
            </li>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/about-connector.svg" alt="" className={s.connector} />
            <li className={`${s.jCard} ${s.jLife}`}>
              <p className={s.jLabel}>4  ·  Your life</p>
              <p className={s.jLifeTitle}>{how.life.title}</p>
              <ul className={s.jLifeList}>
                {how.life.items.map((it) => (
                  <li key={it.text} className={it.done ? s.done : undefined}>
                    <span className={s.box} aria-hidden="true">
                      {it.done ? "✓" : ""}
                    </span>
                    {it.text}
                  </li>
                ))}
              </ul>
            </li>
          </ol>
          <div className={s.howFoot}>
            <ButtonLink href={lessonHref}>
              {how.cta} <Arrow />
            </ButtonLink>
            <p className={s.howNote}>{how.note}</p>
          </div>
        </div>
      </section>

      <section className={s.serve} aria-labelledby="serve-title">
        <div className={`wrap ${s.serveInner}`}>
          <div className={s.serveSide}>
            <Eyebrow>{serve.eyebrow}</Eyebrow>
            <h2 id="serve-title" className={s.h2}>
              {serve.title}
            </h2>
            <p lang="hi" className={s.serveHi}>
              {serve.titleHi}
            </p>
            <p className={s.serveLead}>{serve.lead}</p>
          </div>
          <ul className={s.audiences}>
            {serve.audiences.map((a) => (
              <li key={a.title} className={s.aud}>
                <span className={`${s.dot} ${a.dot === "green" ? s.dotGreen : ""}`} aria-hidden="true" />
                <h3 className={s.audTitle}>{a.title}</h3>
                <p className={s.audText}>{a.text}</p>
              </li>
            ))}
            <li className={`${s.aud} ${s.audInst}`}>
              <p className={s.audEyebrow}>{serve.institutions.eyebrow}</p>
              <h3 className={s.audTitle}>{serve.institutions.title}</h3>
              <p className={s.audText}>{serve.institutions.text}</p>
              <Link href="/contact#rp-workshop" className={s.audLink}>
                {serve.institutions.cta}&nbsp; <span aria-hidden="true">→</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className={s.people} aria-labelledby="people-title">
        <div className={`wrap ${s.peopleInner}`}>
          <header className={`${s.center} ${s.peopleHead}`}>
            <p className={s.eyebrow}>{people.eyebrow}</p>
            <h2 id="people-title" className={s.h2}>
              {people.title}
            </h2>
          </header>
          <div className={s.panels}>
            <div className={s.panel}>
              <p className={s.panelEyebrow}>{people.team.eyebrow}</p>
              <h3 className={s.panelTitle}>{people.team.title}</h3>
              <p className={s.panelText}>{people.team.text}</p>
              <ul className={s.team}>
                {people.team.members.map((m) => (
                  <li key={m.name} className={s.member}>
                    <div className={s.portrait}>
                      {m.photo ? (
                        <Image src={m.photo} alt={m.name} fill sizes="(max-width: 767px) 50vw, 210px" />
                      ) : (
                        <span aria-hidden="true">{initials(m.name)}</span>
                      )}
                    </div>
                    <div className={s.memberInfo}>
                      <p className={s.memberName}>{m.name}</p>
                      <p className={s.memberRole}>{m.role}</p>
                     <p className={s.memberDesc} >{m.desc}</p>
                      {m.line && (
                        <>
                          <span className={s.memberRule} aria-hidden="true" />
                          <p className={s.memberLine}>{m.line}</p>
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            
<div className={s.memory}>
  <p className={s.panelEyebrow}>In loving memory</p>

  <ul className={s.memoryList}>
    {people.team.memory.map((m) => (
      <li key={m.name} className={s.memoryItem}>
        <div className={s.memoryPhoto}>
          {m.photo ? (
            <Image
              src={m.photo}
              alt={m.name}
              fill
              sizes="64px"
            />
          ) : (
            <span aria-hidden="true">{initials(m.name)}</span>
          )}
        </div>

        <div className={s.memoryContent}>
          <p className={s.memoryName}>{m.name}</p>
          {m.desc && (
            <p className={s.memoryDesc}>{m.desc}</p>
          )}
        </div>
      </li>
    ))}
  </ul>
</div>

            </div>
            
<div className={s.panel}>
  <p className={s.panelEyebrow}>{people.kutumb.eyebrow}</p>
  <h3 className={s.panelTitle}>{people.kutumb.title}</h3>
  <p className={s.panelText}>{people.kutumb.text}</p>

  <ul className={s.collabs}>
    {people.kutumb.collaborators.map((c) => (
      <li key={c.name} className={s.collab}>
        <span className={s.logo}>
          {c.logo ? (
            <Image
              src={c.logo}
              alt={`${c.name} logo`}
              fill
              sizes="64px"
              style={{
                objectFit: "contain",
                padding: "6px",
              }}
            />
          ) : (
            c.initials
          )}
        </span>

        <div className={s.collabText}>
          <p className={s.collabName}>{c.name}</p>

          {c.text && (
            <p className={s.collabDesc}>{c.text}</p>
          )}

          {c.url && (
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className={s.collabLink}
            >
              Visit&nbsp; <span aria-hidden="true">→</span>
              <span className="sr-only">
                {" "}{c.name} (opens in a new tab)
              </span>
            </a>
          )}
        </div>
      </li>
    ))}
  </ul>
</div>

          </div>
        </div>
      </section>

      <section className={s.believe} aria-labelledby="believe-title">
        <div className={`wrap ${s.believeInner}`}>
          <header>
            <p className={s.believeEyebrow}>{beliefs.eyebrow}</p>
            <h2 id="believe-title" className={s.believeTitle}>
              {beliefs.title}
            </h2>
          </header>
          <Beliefs items={beliefs.items} />
          <div className={s.believeFoot}>
            <div>
              <p lang="hi" className={s.believeHi}>
                {beliefs.closingHi}
              </p>
              <p className={s.believeEn}>{beliefs.closing}</p>
            </div>
            <div className={s.actions} style={{ paddingTop: 0, gap: 14 }}>
              <ButtonLink href="/courses?price=free" variant="primaryDark">
                Begin your first course
              </ButtonLink>
              <ButtonLink href="/contact#rp-workshop" variant="secondaryDark">
                Partner with us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className={s.curious} aria-labelledby="curious-title">
        <div className={`wrap ${s.curiousInner}`}>
          <div className={s.splitHead}>
            <p className={`${s.eyebrow} ${s.splitLabel}`}>{curious.eyebrow}</p>
            <div className={s.splitBody} style={{ gap: 12 }}>
              <h2 id="curious-title" className={s.h2}>
                {curious.title}
              </h2>
              <p className={s.leadRust}>{curious.lead}</p>
            </div>
          </div>
          <FlipCards cards={curious.cards} />
        </div>
      </section>

      <section className={s.story} aria-labelledby="story-title">
        <div className={`wrap ${s.storyInner}`}>
          <header className={`${s.center} ${s.storyHead}`}>
            <p className={s.eyebrow}>{video.eyebrow}</p>
            <h2 id="story-title" className={s.h2}>
              {video.title}
            </h2>
            <p className={s.storyLead}>{video.lead}</p>
          </header>
          <StoryVideo
            src={video.src}
            captions={video.captions}
            poster={video.poster}
            captionHi={video.captionHi}
            meta={video.meta}
            title={video.title}
          />
        </div>
      </section>
    </>
  );
}


export default function AboutPage() {
  return (
    <Suspense fallback={null}>
      <AboutContent />
    </Suspense>
  );
}
