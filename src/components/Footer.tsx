import React from 'react';
import { BRAND_ASSETS, CONTACT_EMAIL, SOCIAL_LINKS } from '../data/agencyData';

interface FooterProps {
  onNavigateHomeSection: (sectionId?: string) => void;
  onNavigateServices?: () => void;
  onNavigatePortfolio: () => void;
  onNavigateBlog: () => void;
  onNavigatePath: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHomeSection,
  onNavigateServices,
  onNavigatePortfolio,
  onNavigateBlog,
  onNavigatePath,
}) => {
  const handleServicesLink = () => {
    if (onNavigateServices) {
      onNavigateServices();
    } else {
      onNavigatePath('/services');
    }
  };
  return (
    <footer className="bg-dark-surface dark:bg-dark-surface-container-lowest text-dark-on-surface border-t border-dark-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHomeSection('top');
            }}
            className="flex items-center gap-gutter-sm self-start"
          >
          <img
            src={BRAND_ASSETS.logo}
            alt="Web Cosmos logo"
            loading="lazy"
            decoding="async"
            className="w-8 h-8 object-contain shrink-0"
          />
          <span className="font-headline text-title-lg text-dark-on-surface">
            Web Cosmos
          </span>
        </a>
        <p className="font-body text-body-sm text-dark-on-surface-variant">
          Connect, Create, Thrive. Lucknow-headquartered digital agency serving Pan-India across web
          &amp; mobile apps, branding &amp; packaging, Meta/Google Ads, SEO/GEO, and video editing.
        </p>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            © 2026 Web Cosmos
          </span>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-label-md text-dark-primary">PAN-INDIA SERVICES</span>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              handleServicesLink();
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            Web, App, UI/UX &amp; E-commerce
          </a>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              handleServicesLink();
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            Branding, Logo, Packaging &amp; Merch
          </a>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              handleServicesLink();
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            Meta/Google Ads, SEO, GEO &amp; SMM
          </a>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              handleServicesLink();
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            Reels, Shorts &amp; Motion Video
          </a>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-label-md text-dark-primary">AGENCY</span>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/about');
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            About Us
          </a>
          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePortfolio();
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            Case Studies
          </a>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigateBlog();
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            Editorial Blog
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/contact');
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            Contact
          </a>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-label-md text-dark-primary">LEGAL &amp; CONNECT</span>
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/privacy-policy');
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/terms');
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            Terms &amp; Conditions
          </a>
          <a
            href="/disclaimer"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/disclaimer');
            }}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            Disclaimer
          </a>
          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
            >
              {CONTACT_EMAIL}
            </a>
            {SOCIAL_LINKS.filter((s) => s.label === 'Google Business').map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
              >
                • Google
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
