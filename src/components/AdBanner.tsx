import React, { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export type AdFormat = 'leaderboard' | 'in-article' | 'sidebar';

interface AdBannerProps {
  format: AdFormat;
  slot?: string;
  className?: string;
}

const FORMAT_DIMENSIONS: Record<AdFormat, string> = {
  leaderboard: 'min-h-[90px]',
  'in-article': 'min-h-[120px]',
  sidebar: 'min-h-[250px]',
};

/**
 * Zero-CLS Google AdSense slot container.
 * Collapses completely when no AdSense publisher ID/slot is active or when an ad returns unfilled.
 */
export const AdBanner: React.FC<AdBannerProps> = ({
  format,
  slot,
  className = '',
}) => {
  const adsenseClient = import.meta.env.VITE_ADSENSE_CLIENT_ID as
    | string
    | undefined;
  const isConfigured = Boolean(adsenseClient && slot);

  const insRef = useRef<HTMLModElement | null>(null);
  const [unfilled, setUnfilled] = useState(false);

  useEffect(() => {
    if (!isConfigured || !insRef.current) return;

    const el = insRef.current;
    const observer = new MutationObserver(() => {
      if (el.getAttribute('data-ad-status') === 'unfilled') {
        setUnfilled(true);
      }
    });
    observer.observe(el, {
      attributes: true,
      attributeFilter: ['data-ad-status'],
    });

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      setUnfilled(true);
    }

    return () => observer.disconnect();
  }, [isConfigured, slot]);

  if (!isConfigured || unfilled) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={format}
      className={`w-full overflow-hidden rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-center ${FORMAT_DIMENSIONS[format]} ${className}`}
    >
      <ins
        ref={insRef}
        className="adsbygoogle block w-full"
        style={{ display: 'block' }}
        data-ad-client={adsenseClient}
        data-ad-slot={slot}
        data-ad-format={format === 'in-article' ? 'fluid' : 'auto'}
        data-full-width-responsive="true"
      />
    </aside>
  );
};
