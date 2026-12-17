import React from 'react';
import {
  BRAND_ASSETS,
  CONTACT_EMAIL,
  CORE_VALUES,
  GMB_PROFILE,
  PAN_INDIA_HUBS,
  SERVICES,
  WHY_CHOOSE_US,
  type ServiceChipName,
} from '../data/agencyData';
import { InquirySection } from './InquirySection';

export interface TrustPageNavProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<TrustPageNavProps> = ({ onNavigate }) => {
  return (
    <>
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              Home
            </a>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-light-on-surface dark:text-dark-on-surface font-medium">
              About Web Cosmos
            </span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              ABOUT WEB COSMOS • LUCKNOW HQ • SERVING PAN-INDIA
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              5+ YEARS • 48+ LAUNCHES • {GMB_PROFILE.rating}★ GOOGLE RATING
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance max-w-4xl">
            One senior collective built to connect, create, and thrive.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-3xl text-pretty">
            Headquartered in Lucknow, Uttar Pradesh, Web Cosmos is a full-service digital agency
            partnering with ambitious startups, D2C brands, and enterprises Pan-India across website
            &amp; mobile app development, UI/UX, branding, logo, packaging &amp; merch design,
            Meta/Google Ads, SEO, GEO, SMM, and video production.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-xs">
            {PAN_INDIA_HUBS.slice(0, 8).map((hub) => (
              <span
                key={hub}
                className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                {hub}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors duration-state-change font-label text-label-lg"
            >
              <span>Start a Project</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_outward
              </span>
            </a>
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/portfolio');
              }}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change font-label text-label-lg"
            >
              <span>Explore Case Studies</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-dark-surface dark:bg-dark-surface-container-lowest text-dark-on-surface border-b border-dark-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div className="rounded-lg border border-dark-outline-variant bg-dark-surface-container p-gutter-sm">
            <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded bg-dark-surface-container-high">
              <img
                src={BRAND_ASSETS.studioTeam}
                alt="Web Cosmos team collaborating in the studio"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            <div className="bg-dark-surface-container border border-dark-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-md text-dark-on-surface border-b border-dark-outline-variant pb-gutter-md">
                Our Core Values
              </h2>
              <div className="flex flex-col gap-gutter-lg">
                {CORE_VALUES.map((item) => (
                  <div key={item.title} className="flex items-start gap-gutter-md">
                    <span className="w-9 h-9 rounded bg-dark-secondary-container text-dark-on-secondary-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        {item.icon}
                      </span>
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-md text-dark-on-surface">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-md text-dark-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-dark-surface-container border border-dark-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-md text-dark-on-surface border-b border-dark-outline-variant pb-gutter-md">
                Why Teams Choose Web Cosmos
              </h2>
              <div className="flex flex-col gap-gutter-lg">
                {WHY_CHOOSE_US.map((item) => (
                  <div key={item.title} className="flex items-start gap-gutter-md">
                    <span className="w-9 h-9 rounded bg-dark-surface-container-high text-dark-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        {item.icon}
                      </span>
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-md text-dark-on-surface">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-md text-dark-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light-surface dark:bg-dark-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
          <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
            CAPABILITIES &amp; EDITORIAL STANDARDS
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
            Four disciplines, one accountable partner.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-[22px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                  {svc.icon}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {svc.name}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {svc.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export interface ContactPageProps {
  selectedServices: ServiceChipName[];
  onToggleService: (service: ServiceChipName) => void;
  sourceParam?: string | null;
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  selectedServices,
  onToggleService,
  sourceParam,
  onNavigate,
}) => {
  return (
    <>
      <section className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl flex flex-col gap-gutter-md">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              Home
            </a>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-light-on-surface dark:text-dark-on-surface font-medium">
              Contact
            </span>
          </nav>

            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              CONTACT WEB COSMOS • LUCKNOW HQ • SERVING PAN-INDIA
            </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
            Start a conversation with our studio team.
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
            Based in Vrindavan Colony, Lucknow (Uttar Pradesh) and serving clients Pan-India across
            websites, mobile apps, UI/UX, branding, packaging, Meta/Google Ads, SEO/GEO, SMM, and
            video editing. Email us at{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-light-primary dark:text-dark-primary underline"
            >
              {CONTACT_EMAIL}
            </a>{' '}
            or share your project brief below.
          </p>
        </div>
      </section>

      <InquirySection
        selectedServices={selectedServices}
        onToggleService={onToggleService}
        sourceParam={sourceParam}
      />
    </>
  );
};

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  updatedAt: string;
  breadcrumbLabel: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

const LegalPageLayout: React.FC<LegalLayoutProps> = ({
  eyebrow,
  title,
  updatedAt,
  breadcrumbLabel,
  onNavigate,
  children,
}) => (
  <section className="bg-light-surface dark:bg-dark-surface transition-colors duration-state-change">
    <div className="max-w-[900px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
      <div className="flex flex-col gap-gutter-md pb-gutter-lg border-b border-light-outline-variant dark:border-dark-outline-variant">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
          >
            Home
          </a>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            chevron_right
          </span>
          <span className="text-light-on-surface dark:text-dark-on-surface font-medium">
            {breadcrumbLabel}
          </span>
        </nav>

        <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
          {eyebrow}
        </span>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
          {title}
        </h1>
        <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Last updated: {updatedAt} • Web Cosmos (webcosmos.co.in) • Lucknow, Uttar Pradesh, India
        </span>
      </div>

      <div className="flex flex-col gap-gutter-lg font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
        {children}
      </div>
    </div>
  </section>
);

export const PrivacyPolicyPage: React.FC<TrustPageNavProps> = ({ onNavigate }) => (
  <LegalPageLayout
    eyebrow="LEGAL & TRANSPARENCY"
    title="Privacy Policy"
    updatedAt="December 4, 2026"
    breadcrumbLabel="Privacy Policy"
    onNavigate={onNavigate}
  >
    <p>
      At <strong className="text-light-on-surface dark:text-dark-on-surface">Web Cosmos</strong>{' '}
      (accessible at{' '}
      <strong className="text-light-on-surface dark:text-dark-on-surface">
        https://webcosmos.co.in
      </strong>
      ), operated from Lucknow, Uttar Pradesh, India, safeguarding visitor privacy is one of our
      core priorities. This Privacy Policy explains what information is collected and recorded by
      Web Cosmos and how we use it.
    </p>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        1. Information We Collect
      </h2>
      <p>
        When you submit a project inquiry, newsletter subscription, or callback request on{' '}
        <strong className="text-light-on-surface dark:text-dark-on-surface">webcosmos.co.in</strong>
        , we collect the contact details you voluntarily provide—such as your full name, work email
        address, company name, phone or WhatsApp number, and project scope notes—solely to respond
        to your inquiry and deliver requested agency consultations.
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        2. Log Files &amp; Technical Diagnostics
      </h2>
      <p>
        Like most standard web hosts, our servers record routine diagnostic log files including
        Internet Protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and
        time stamps, referring/exit pages, and aggregate traffic counts. This technical data is not
        linked to personally identifiable information and is used strictly to monitor uptime,
        diagnose performance issues, and defend against automated abuse.
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        3. Cookies &amp; Local Preferences
      </h2>
      <p>
        Web Cosmos uses browser storage (including <code className="font-mono">localStorage</code>{' '}
        for remembering your Light/Dark theme selection) and standard HTTP cookies to enhance
        navigation reliability and remember user preferences.
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container p-gutter-lg">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        4. Google AdSense &amp; DoubleClick DART Cookie Disclosure
      </h2>
      <p>
        Google is a third-party vendor on <strong className="text-light-on-surface dark:text-dark-on-surface">webcosmos.co.in</strong>.
        Google uses advertising cookies, including the DoubleClick DART cookie, to serve ads to
        visitors based upon their visit to this website and other websites on the internet.
      </p>
      <p>
        Third-party ad servers or ad networks use technologies like cookies, JavaScript, or web
        beacons in their respective advertisements and links that appear on Web Cosmos, which are
        sent directly to users&apos; browsers. They automatically receive your IP address when this
        occurs. These technologies are used to measure the effectiveness of their advertising
        campaigns and/or to personalize advertising content. Web Cosmos has no access to or control
        over these cookies used by third-party advertisers.
      </p>
      <p>
        Visitors may opt out of personalized advertising by visiting{' '}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-light-primary dark:text-dark-primary underline"
        >
          Google Ads Settings
        </a>{' '}
        and may review Google&apos;s advertising cookie practices in the{' '}
        <a
          href="https://policies.google.com/technologies/ads"
          target="_blank"
          rel="noopener noreferrer"
          className="text-light-primary dark:text-dark-primary underline"
        >
          Google Privacy &amp; Terms for Advertising
        </a>
        .
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        5. Your Privacy Rights (DPDP Act, GDPR &amp; CCPA)
      </h2>
      <p>
        Depending on your jurisdiction—including under India&apos;s Digital Personal Data Protection
        (DPDP) Act, the EU GDPR, and California&apos;s CCPA—you have the right to request access to
        personal data we hold about you, request correction or deletion of that data, or withdraw
        consent for promotional communications.
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        6. Children&apos;s Information
      </h2>
      <p>
        Web Cosmos does not knowingly collect any Personal Identifiable Information from children
        under the age of 13. If you believe that a child provided such information on our website,
        please contact us immediately and we will promptly remove it from our records.
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        7. Contact Information
      </h2>
      <p>
        For privacy inquiries, data removal requests, or questions about this policy, please write to{' '}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-light-primary dark:text-dark-primary underline"
        >
          {CONTACT_EMAIL}
        </a>{' '}
        or reach our office in Lucknow, Uttar Pradesh, India via our{' '}
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact');
          }}
          className="text-light-primary dark:text-dark-primary underline"
        >
          Contact page
        </a>
        .
      </p>
    </div>
  </LegalPageLayout>
);

export const TermsPage: React.FC<TrustPageNavProps> = ({ onNavigate }) => (
  <LegalPageLayout
    eyebrow="LEGAL & GOVERNANCE"
    title="Terms & Conditions"
    updatedAt="December 4, 2026"
    breadcrumbLabel="Terms & Conditions"
    onNavigate={onNavigate}
  >
    <p>
      By accessing or using <strong className="text-light-on-surface dark:text-dark-on-surface">https://webcosmos.co.in</strong>,
      you agree to be bound by these Terms &amp; Conditions. If you disagree with any part of these
      terms, please discontinue use of the website.
    </p>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        1. Intellectual Property &amp; Editorial Content
      </h2>
      <p>
        Unless otherwise stated, Web Cosmos owns the intellectual property rights for all editorial
        playbooks, visual assets, code samples, and brand trademarks published on{' '}
        <strong className="text-light-on-surface dark:text-dark-on-surface">webcosmos.co.in</strong>.
        You may read, share links to, and reference short excerpts with clear attribution, but you
        may not republish full articles or mirror site templates for commercial redistribution
        without prior written permission.
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        2. Agency Services &amp; Project Scopes
      </h2>
      <p>
        Project timelines, deliverables, pricing, and ownership terms for paid branding, software
        engineering, marketing, or video engagements are governed exclusively by a separately signed
        Statement of Work (SOW) or Master Services Agreement between the client and Web Cosmos.
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        3. Acceptable Use
      </h2>
      <p>
        You agree not to use automated scraping bots to overload our infrastructure, attempt
        unauthorized access to server endpoints, or submit spam or deceptive inquiries through our
        contact forms.
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        4. Limitation of Liability
      </h2>
      <p>
        Website content and editorial guides are provided on an &ldquo;as is&rdquo; basis without
        warranties of any kind. In no event shall Web Cosmos be liable for indirect, incidental, or
        consequential damages arising from your use of the website or reliance on published articles.
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        5. Governing Law &amp; Jurisdiction
      </h2>
      <p>
        These Terms &amp; Conditions are governed by and construed in accordance with the laws of
        India, and any disputes shall be subject to the exclusive jurisdiction of the courts in
        Lucknow, Uttar Pradesh, India.
      </p>
    </div>
  </LegalPageLayout>
);

export const DisclaimerPage: React.FC<TrustPageNavProps> = ({ onNavigate }) => (
  <LegalPageLayout
    eyebrow="EDITORIAL & ADVERTISING DISCLOSURE"
    title="Disclaimer"
    updatedAt="December 4, 2026"
    breadcrumbLabel="Disclaimer"
    onNavigate={onNavigate}
  >
    <p>
      All articles, technical playbooks, architecture guides, and case studies published on{' '}
      <strong className="text-light-on-surface dark:text-dark-on-surface">https://webcosmos.co.in</strong>{' '}
      are published in good faith and for general informational and educational purposes only.
    </p>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        1. Performance &amp; Case Study Metrics
      </h2>
      <p>
        Growth metrics, ROAS figures, conversion lifts, and traffic outcomes described in our
        portfolio case studies or blog playbooks reflect historical results achieved under specific
        client conditions and budgets. They do not guarantee identical future performance for every
        business or campaign.
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        2. No Legal, Financial, or Compliance Advice
      </h2>
      <p>
        Technical implementations covering analytics, cookie consent, or data pipelines are shared as
        engineering patterns and do not constitute formal legal or regulatory compliance advice.
        Consult qualified legal counsel before deploying tracking in regulated markets.
      </p>
    </div>

    <div className="flex flex-col gap-gutter-xs">
      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        3. External Links &amp; Advertising Disclosure
      </h2>
      <p>
        Pages on <strong className="text-light-on-surface dark:text-dark-on-surface">webcosmos.co.in</strong>{' '}
        may display contextual advertisements served through Google AdSense and contain links to
        external websites. While we aim to link only to reputable resources, Web Cosmos has no
        control over the content, uptime, or privacy practices of external sites. For details on ad
        personalization, review our{' '}
        <a
          href="/privacy-policy"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/privacy-policy');
          }}
          className="text-light-primary dark:text-dark-primary underline"
        >
          Privacy Policy
        </a>
        .
      </p>
    </div>
  </LegalPageLayout>
);
