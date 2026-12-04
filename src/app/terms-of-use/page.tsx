
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import styles from "./TermsOfUse.module.css";
import { getLocalizedAlternates, getSiteLocale, HindiContent } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const isHindi = (await getSiteLocale()) === "hi";
  return {
    title: isHindi ? "उपयोग की शर्तें" : "Terms of Use",
    description: isHindi
      ? "ब्रह्मवर्चस प्लेटफ़ॉर्म, पाठ्यक्रमों और सेवाओं के उपयोग से संबंधित नियम एवं शर्तें पढ़ें।"
      : "Read the Terms of Use for Brahmvarchas, including access and registration, permitted use, intellectual property, payments and refunds, code of conduct, liability and governing law.",
    alternates: await getLocalizedAlternates("/terms-of-use"),
  };
}

type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className={styles.section}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function TermsOfUsePage() {
  return (
    <HindiContent>
    <main className={styles.page}>
      <div className={`wrap ${styles.container}`}>
        <div className={styles.breadcrumb}>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Terms of Use" },
            ]}
          />
        </div>

        <header className={styles.header}>
          <p className={styles.eyebrow}>BRAHM VARCHAS SHIKSHA</p>
          <h1 className={styles.title}>Terms of Use</h1>
          <p className={styles.intro}>
            Please read these terms carefully before accessing
            our website, learning platform, courses or services.
          </p>
        </header>

        <article className={styles.content}>
          <p>
            These Terms of Use set out the terms and conditions
            for use of this Brahmvarchas (
            <strong>“Website”</strong>) and any content, Public
            Forums, or services offered on or through the
            Website and/or through any mobile application(s) (
            <strong>“Application”</strong>) (collectively
            referred to as the <strong>“Platform”</strong>).
          </p>

          <p>
            These Terms of Use apply to end users of the Website
            (referred to as <strong>“Learners”, “You”, “Your”</strong>).
            These Terms of Use, including the{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>{" "}
            and any other terms and conditions published on the
            Platform or communicated to you from time to time
            (collectively referred to as the “Agreement”),
            define the relationship and responsibilities between
            You and Creator (as defined herein) in using the
            Platform. Your access to the Platform is subject to
            Your acceptance of this Agreement. Hence, please
            take Your time to read this Agreement.
          </p>

          <p>
            When we speak of <strong>“Creator”, “we”, “us”</strong>,
            and <strong>“our”</strong>, we collectively mean
            Brahmvarchas being the creator of this Platform and
            the content/materials/services contained therein.
          </p>

          <p>
            By accessing this Platform, You are agreeing to be
            bound by the terms of this Agreement, all applicable
            laws and regulations. From time-to-time, versions of
            the above-mentioned policies and terms are made
            available on the Platform for Your reference and to
            understand how we handle Your personal information.
            By using or visiting the Platform and services
            provided to You on, from, or through the Platform,
            You are expressly agreeing to the terms of the
            Agreement and any other terms that are updated from
            time to time.
          </p>

          <p>
            If You disagree with any part of this Agreement or
            do not wish to be bound by the same, then please do
            not use the Platform in any manner.
          </p>

          <Section id="access-registration" title="1. Access and Registration">
            <p>
              If You’re an individual You must be at least 18
              (eighteen) years of age, or, if You are between
              the ages of 13 and 18, You must have Your parent
              or legal guardian&apos;s permission to use the
              Platform. By using the Platform, You are, through
              Your actions, representing and warranting to us
              that You have obtained the appropriate
              consents/permissions to use the Platform. If You
              are under the age of 13 years or 16 years
              (depending on your country of residence), You may
              neither use our Platform in any manner nor may
              You register for any content or services offered
              therein.
            </p>

            <p>
              To access any Content (as defined below) offered
              on the Platform, we require You to register for
              the same by providing Your name and email address.
              Please read our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>{" "}
              to understand how we handle Your information.
              Further, You may also be required to make payment
              of a fee to access the Content, if applicable.
              For more information, please read our{" "}
              <Link href="/refund-policy">Refund Policy</Link>.
              You represent that the information indicated by
              You during Your enrolment or registration for any
              Content on the Platform is true and complete,
              that You meet the eligibility requirements for
              use of the Platform and the Content offered
              therein, and You agree to update us upon any
              changes to the information by writing to us at
              the contact information provided in the
              &apos;Contact Us&apos; section below.
            </p>

            <p>
              For the purpose of this Agreement,{" "}
              <strong>“Content”</strong> shall mean and include
              any course or session (whether pre-recorded or
              live) published by the Creator on the Platform,
              including, but not limited to any reference
              materials and text files (if any) offered to You
              as part of the Content.
            </p>

            <p>
              When You register or enrol for any Content on the
              Platform, You may also have access to discussion
              forums that enable You to exchange Your thoughts
              and knowledge in relation to the Content or its
              subject-matter, with us and other registrants to
              the Content (<strong>“Public Forum”</strong>).
              Participating in the Public Forum is completely
              Your choice and by registering or enrolling to
              Content on the Platform, You are not obligated
              to participate in such Public Forum.
            </p>

            <p>
              We maintain and reserve the right to refuse
              access to the Platform or remove content posted
              by You in the Public Forums, at any time without
              notice to You, if, in our opinion, You have
              violated any provision of this Agreement.
            </p>

            <p>
              Further, to access the Platform and/or view the
              content on the Platform, You will need to use a{" "}
              <strong>“Supported/Compatible Device”</strong>{" "}
              which means a personal computer, mobile phone,
              portable media player, or other electronic device
              that meets the system and compatibility
              requirements and on which You are authorized to
              operate the Platform. Supported/Compatible
              Devices may change from time to time and may
              depend on software or systems provided or
              maintained by device manufacturers or other
              third parties. Please make sure that the device
              You use is compatible with the systems/software
              used on the Platform.
            </p>
          </Section>

          <Section id="license" title="3. License to Use">
            <p>
              You are granted a limited, non-exclusive license
              to access and view the Content on the Platform
              for Your own personal, non-commercial use only.
              Further, if so allowed on the Platform, You may
              temporarily download one copy of any downloadable
              Content (including Creator Content) on the
              Platform for personal and non-commercial
              transitory viewing only.
            </p>

            <p>
              This license does not grant You the right to
              assign or sublicense the license granted under
              this Agreement to anyone else. Further, You may
              not:
            </p>

            <ol>
              <li>
                Modify, edit or copy the Content, Creator
                Content or any material made available on the
                Platform.
              </li>
              <li>
                Create derivative works or exploit any material
                made available on the Platform, including
                copyrighted material, trademarks, or other
                proprietary information, in a manner not
                permitted under this license.
              </li>
              <li>
                Publicly display the Content, Creator Content
                or any material made available on the Platform,
                commercially or non-commercially, or otherwise
                use the same for any commercial purpose.
              </li>
              <li>
                Attempt to decompile or reverse engineer any
                software contained in the Platform.
              </li>
              <li>
                Remove any copyright or other proprietary
                notations from the Content, Creator Content or
                any material made available on the Platform.
              </li>
              <li>
                Transfer any material made available on the
                Platform to another person or mirror it on any
                other server.
              </li>
            </ol>

            <p>
              For the purpose of this Agreement,{" "}
              <strong>“Creator Content”</strong> shall mean and
              include any audio files, video files,
              audio-visual files, images, text materials
              (including .doc, .docx, and .pdfs) (other than
              the Content) uploaded or otherwise published on
              the Platform by the Creator to be accessed by
              You, including content/material posted by the
              Creator in any Public Forum.
            </p>

            <p>
              This license shall automatically terminate if
              You violate any of these restrictions and may
              be terminated by us at any time. Upon termination
              of this license or Your viewing of any material
              on the Platform, You must destroy any downloaded
              materials in Your possession, whether in
              electronic or printed format.
            </p>
          </Section>

          <Section id="communications" title="5. Communications">
            <p>
              The Platform includes provision and facilitation
              of Public Forums designed to enable You to
              communicate with us and other registrants to the
              Content You have registered for. Use of these
              Public Forums is completely Your choice and You
              are not obligated to participate. If You choose
              to participate, You agree to adhere to the terms
              specified in the Code of Conduct section below
              and any other terms published on our Platform.
            </p>

            <p>
              If it comes to our notice that Your conduct
              violates this Agreement, we may terminate or
              suspend Your access to any Public Forums at any
              time, without notice, for any reason.
            </p>

            <p>
              You represent and warrant that You own and
              control all rights in and to any content,
              including chats, postings, or materials,
              uploaded or posted by You on the Public Forums
              or anywhere on the Platform (
              <strong>“Learner Content”</strong>), or that You
              are licensed to use and reproduce such Learner
              Content. We are not responsible for information
              You choose to share on Public Forums or for
              actions of other users.
            </p>

            <p>
              You shall be solely responsible for Learner
              Content, including its legality, reliability,
              accuracy, appropriateness and the consequences
              of its publication.
            </p>

            <p>
              Unless otherwise indicated by You in writing,
              including by email, You grant us a non-exclusive,
              royalty-free, irrevocable, perpetual and fully
              sublicensable right to use, reproduce, modify,
              adapt, publish, translate, create derivative
              works from, distribute, and display such Learner
              Content throughout the world in any media.
            </p>
          </Section>

          <Section id="code-of-conduct" title="7. Code of Conduct">
            <p>You agree to the following:</p>

            <h3>Legitimate usage of the Platform</h3>
            <p>
              You agree to use the Platform only for lawful
              purposes and may not use it to engage in
              activities that violate applicable central,
              state, local, federal or international laws or
              regulations. You agree not to use the Platform
              in any manner that would disrupt, damage or
              impair the Platform or access to it, including
              promoting illegal activity such as hacking,
              cracking, distribution of counterfeit software,
              compromised accounts, cheats, hacks or
              fraudulent activity.
            </p>

            <h3>No harmful or dangerous content</h3>
            <p>
              Content which incites or promotes violence, may
              cause physical or emotional harm, may endanger
              the safety of any individual or is otherwise
              objectionable is expressly prohibited. The
              Platform is to be used only for permitted uses
              detailed under this Agreement.
            </p>

            <h3>No hateful or defamatory content</h3>
            <p>
              While individuals have the right to voice their
              opinions, we do not encourage or tolerate hate
              speech or statements that are libellous,
              slanderous, threatening, violent, predatory,
              defamatory, or that incite hatred against
              specific individuals or groups with respect to
              race or ethnic origin, country, caste, religion,
              disability, gender, age, sexual orientation or
              gender identity.
            </p>

            <h3>Violent and graphic content</h3>
            <p>
              Content whose sole objective is to sensationalise,
              shock or disturb individuals is not allowed.
              Content that promotes terrorist acts or incites
              violence may not be uploaded to the Platform.
            </p>

            <h3>Harassment and bullying</h3>
            <p>
              We do not tolerate harassment or bullying and
              strive to keep the Platform a safe space for
              learning. This includes abusive videos, comments,
              messages, revealing someone&apos;s personal or
              sensitive information, content intended to
              humiliate someone, sexual harassment or sexual
              bullying in any form.
            </p>

            <h3>Spam</h3>
            <p>
              Posting untargeted, unwanted and repetitive
              content, comments or messages intended to spam
              a Public Forum or the Platform and drive traffic
              to third-party sites violates this Agreement.
              Links to external websites containing malware
              or other prohibited material are not allowed.
            </p>

            <h3>Scams</h3>
            <p>
              Content uploaded or posted to trick others for
              financial gain is not allowed. Extortion and
              blackmail are not tolerated.
            </p>

            <h3>Privacy violation</h3>
            <p>
              Please refer to our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>{" "}
              to understand how to protect Your privacy and
              respect the privacy of other Users.
            </p>

            <h3>Impersonation</h3>
            <p>
              Impersonating another person, including another
              learner, is not permitted. This includes using
              names, images, documents, certificates, logos,
              brand names or other distinguishing marks that
              do not belong to You, or pretending to be a
              company, institute or group.
            </p>

            <h3>Unauthorized Access or Disabling of Platform</h3>
            <p>You agree not to:</p>

            <ol>
              <li>
                Use the Platform in a manner that could
                disable, overburden, damage or impair it, or
                interfere with another user&apos;s use.
              </li>
              <li>
                Use a manual process to monitor or copy
                Platform material for an unauthorized purpose.
              </li>
              <li>
                Use a device, software or routine that
                interferes with the proper working of the
                Platform.
              </li>
              <li>Attack the Platform via a denial-of-service attack.</li>
              <li>
                Attempt unauthorized access to, interfere
                with, or disrupt any part of the Platform,
                its servers or connected systems.
              </li>
              <li>
                Introduce viruses, trojan horses, worms,
                keystroke loggers, malware or other
                technologically harmful material.
              </li>
            </ol>

            <p>
              If any violation of the above rules of conduct
              comes to our notice, we reserve the right to
              refuse Your access to the Platform, terminate
              accounts or remove violating content at any
              time without notice to You.
            </p>
          </Section>

          <Section id="intellectual-property" title="8. Intellectual Property">
            <p>
              We own all information and materials, including
              Content and Creator Content (in whatever form
              or media) provided or communicated to You by
              or on behalf of us, including the Platform,
              trademarks, trade dress, logos, wordmarks,
              illustrations, letters, images, ideas, concepts,
              layout, design, flow, look and feel of the
              Platform, graphics, audio files, video files,
              software owned or licensed by us, instructions
              embedded in digital documents and other data,
              information or material made available to You
              by us (
              <strong>“Creator’s Intellectual Property”</strong>).
            </p>

            <p>
              Creator’s Intellectual Property, including
              copyrights and trademarks contained therein,
              may not be modified by You in any way. You
              acknowledge that You do not acquire ownership
              rights to Creator’s Intellectual Property by
              using the Platform. It is protected by
              applicable intellectual property laws,
              including international copyright, trademark,
              patent, trade secret and other proprietary
              rights laws. Unauthorized use, reproduction,
              modification, distribution, transmission,
              republication, display or performance is
              strictly prohibited.
            </p>
          </Section>

          <Section id="feedback" title="9. Feedback">
            <p>
              If You submit suggestions, ideas, comments or
              questions containing product feedback about
              any Content, the Platform or any part thereof,
              either through a Public Forum or otherwise
              (<strong>“Feedback”</strong>), You grant us a
              worldwide, non-exclusive, royalty-free,
              perpetual and irrevocable right to use, and
              full right to sublicense, reproduce, modify,
              adapt, publish, translate, create derivative
              works from, distribute, transmit and display
              such Feedback in any form.
            </p>

            <p>
              You shall have no intellectual property right
              in any Content, Platform or any part thereof
              as a result of our incorporation of Feedback
              into any Content or the Platform.
            </p>
          </Section>

          <Section id="payments-refunds" title="10. Payments and Refunds">
            <p>
              To register/enrol for any Content, You may need
              to pay a fee as applicable (
              <strong>“Content Fee”</strong>). Please refer
              to our Platform for pricing. Payment of such
              Content Fee shall be processed through
              third-party payment processors. Your payments
              may be subject to applicable taxes, so we
              suggest that You read the terms and policies
              of those third-party payment processors.
            </p>

            <p>
              Once You purchase access to Content on the
              Platform, the same cannot be cancelled and
              there shall be no refund of the Content Fee,
              unless otherwise stated in our{" "}
              <Link href="/refund-policy">Refund Policy</Link>.
            </p>

            <p>
              We use third-party service providers to enable
              payments for purchases made on the Platform.
              We do not capture and/or store Your sensitive
              personal information through these payment
              services. Please read the terms and conditions
              of the applicable third-party payment gateway
              or service provider.
            </p>
          </Section>

          <Section id="disclaimer" title="11. Disclaimer">
            <p className={styles.legalText}>
              THE PLATFORM IS PROVIDED TO YOU &quot;AS IS&quot;
              AND &quot;AS AVAILABLE&quot; AND WITH ALL FAULTS
              AND DEFECTS WITHOUT WARRANTY OF ANY KIND. TO THE
              MAXIMUM EXTENT PERMITTED UNDER APPLICABLE LAW,
              THE CREATOR, ON ITS OWN BEHALF AND ON BEHALF OF
              ITS AFFILIATES AND ITS AND THEIR RESPECTIVE
              LICENSORS AND SERVICE PROVIDERS, EXPRESSLY
              DISCLAIMS ALL WARRANTIES, WHETHER EXPRESS,
              IMPLIED, STATUTORY OR OTHERWISE, WITH RESPECT TO
              THE PLATFORM, INCLUDING ALL IMPLIED WARRANTIES
              OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
              PURPOSE, TITLE AND NON-INFRINGEMENT, AND
              WARRANTIES THAT MAY ARISE OUT OF COURSE OF
              DEALING, COURSE OF PERFORMANCE, USAGE OR TRADE
              PRACTICE.
            </p>

            <p className={styles.legalText}>
              WITHOUT LIMITATION TO THE FOREGOING, THE CREATOR
              PROVIDES NO WARRANTY OR UNDERTAKING, AND MAKES
              NO REPRESENTATION OF ANY KIND THAT THE PLATFORM
              OR THE SERVICES OR PRODUCTS OFFERED THEREIN WILL
              MEET YOUR REQUIREMENTS, ACHIEVE ANY INTENDED
              RESULTS, BE COMPATIBLE OR WORK WITH ANY OTHER
              SOFTWARE, APPLICATIONS, SYSTEMS OR SERVICES,
              OPERATE WITHOUT INTERRUPTION, MEET ANY
              PERFORMANCE OR RELIABILITY STANDARDS OR BE
              ERROR FREE OR THAT ANY ERRORS OR DEFECTS CAN OR
              WILL BE CORRECTED.
            </p>

            <p className={styles.legalText}>
              WITHOUT LIMITING THE FOREGOING, THE CREATOR
              MAKES NO REPRESENTATION OR WARRANTY OF ANY KIND,
              EXPRESS OR IMPLIED: (I) AS TO THE OPERATION OR
              AVAILABILITY OF THE PLATFORM, OR THE INFORMATION,
              CONTENT, MATERIALS OR PRODUCTS INCLUDED THEREON;
              (II) THAT THE PLATFORM WILL BE UNINTERRUPTED OR
              ERROR-FREE; (III) AS TO THE ACCURACY, RELIABILITY
              OR CURRENCY OF ANY INFORMATION OR CONTENT
              PROVIDED THROUGH THE PLATFORM; OR (IV) THAT THE
              PLATFORM, ITS SERVERS, THE CONTENT, OR E-MAILS
              SENT FROM OR ON BEHALF OF THE CREATOR ARE FREE
              OF VIRUSES, SCRIPTS, TROJAN HORSES, WORMS,
              MALWARE, TIMEBOMBS OR OTHER HARMFUL COMPONENTS.
            </p>

            <p className={styles.legalText}>
              SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION OF
              CERTAIN TYPES OF WARRANTIES OR LIMITATIONS ON
              APPLICABLE STATUTORY RIGHTS OF A CONSUMER, SO
              SOME OR ALL OF THE ABOVE EXCLUSIONS AND
              LIMITATIONS MAY NOT APPLY TO YOU. IN SUCH A
              CASE, THE EXCLUSIONS AND LIMITATIONS SET FORTH
              IN THIS SECTION SHALL BE APPLIED TO THE GREATEST
              EXTENT ENFORCEABLE UNDER APPLICABLE LAW.
            </p>
          </Section>

          <Section id="limitation-liability" title="12. Limitation of Liability">
            <p>
              In no event shall the Creator be liable for any
              damages (including, without limitation, damages
              for loss of data or profit, or due to business
              interruption) arising out of the use or
              inability to use the Content or any other
              materials on the Platform, even if the Creator
              or any authorized personnel of the Creator has
              been notified orally or in writing of the
              possibility of such damage. Some jurisdictions
              do not allow limitations on implied warranties,
              or limitations of liability for consequential
              or incidental damages, so some or all of these
              limitations may not apply to You.
            </p>
          </Section>

          <Section id="indemnity" title="13. Indemnity and Release">
            <p>
              You shall indemnify and hold harmless the
              Creator and, where applicable, its officers,
              directors, agents and employees, from any claim
              or demand, or actions including reasonable
              attorney&apos;s fees, made by any third party
              or penalty imposed due to or arising out of
              Your breach of this Agreement or any document
              incorporated by reference, or Your violation
              of any law, rules, regulations or the rights
              of a third party.
            </p>
          </Section>

          <Section id="third-party-links" title="14. Links to Third Party Website">
            <p>
              Creator has not reviewed all of the sites
              linked to its Platform and is not responsible
              for the contents of any such linked site. The
              inclusion of any link does not imply endorsement
              by the Creator of such site. Use of any such
              linked website is at Your own risk.
            </p>
          </Section>

          <Section id="governing-law" title="15. Governing Law and Jurisdiction">
            <p>
              Any claim relating to the Platform shall be
              governed by the laws of the Creator’s home
              jurisdiction (as provided on the Platform)
              without regard to its conflict of law
              provisions. You agree, as we do, to submit to
              the exclusive jurisdiction of the courts at
              Creator’s home jurisdiction.
            </p>
          </Section>

          <Section id="miscellaneous" title="16. Miscellaneous">
            <h3>
              Alteration of Platform or Amendments to the Conditions
            </h3>
            <p>
              We reserve the right to make changes to our
              Platform, policies and this Agreement at any
              time. We will post the new terms with a
              revision date indicated at the top or, if
              deemed practicable, elsewhere on the Platform.
              You should check our Platform frequently to
              see recent changes. You will be subject to the
              Agreement and the policies in force at the time
              You use the Platform or any part thereof,
              unless a change is required by law or
              government authority, in which case it will
              apply to orders previously placed by You.
            </p>

            <p>
              If any of these conditions is deemed invalid,
              void or for any reason unenforceable, that
              condition will be deemed severable and will not
              affect the validity and enforceability of any
              remaining condition.
            </p>

            <h3>Waiver</h3>
            <p>
              If You breach these conditions and we take no
              action, we will still be entitled to use our
              rights and remedies in any other situation
              where You breach these conditions.
            </p>

            <h3>Assignment</h3>
            <p>
              You may not assign or transfer this Agreement,
              by operation of law or otherwise. Any attempt
              by You to assign or transfer this Agreement
              will be null and void.
            </p>

            <h3>Severability</h3>
            <p>
              If any provision of this Agreement is
              adjudged by a court of competent jurisdiction
              to be unenforceable or invalid, that provision
              will be limited to the minimum extent necessary
              so that this Agreement will otherwise remain
              in effect.
            </p>

            <h3>Events beyond our reasonable control</h3>
            <p>
              We will not be held responsible for any delay
              or failure to comply with our obligations under
              these conditions if the delay or failure arises
              from any cause which is beyond our reasonable
              control. This condition does not affect Your
              statutory rights.
            </p>
          </Section>

          <Section id="contact-us" title="17. Contact Us">
            <p>
              If You have concerns or queries regarding this
              Agreement, You may write to us by email at{" "}
              <a href="mailto:support@brahmvarchas.org">
                support@brahmvarchas.org
              </a>.
            </p>
          </Section>

          <footer className={styles.footer}>
            <p>
              Please also review our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>{" "}
              and <Link href="/refund-policy">Refund Policy</Link>.
            </p>
            <Link href="/" className={styles.backLink}>
              Back to home
            </Link>
          </footer>
        </article>
      </div>
    </main>
    </HindiContent>
  );
}
