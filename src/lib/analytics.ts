/**
 * Conversion events for Google Tag Manager (container GTM-MJN9VXSP).
 *
 * The site only pushes events to window.dataLayer; GTM decides what to send to GA4 / Google Ads.
 * Events pushed:
 *   whatsapp_click  - any link to wa.me / api.whatsapp.com
 *   phone_click     - any tel: link
 *   email_click     - any mailto: link
 *   generate_lead   - an enquiry form was accepted by /api/enquiry (enquiry modal or contact page)
 * Each event carries: link_location (header / footer / mobile_bar / popup / page) and page_path,
 * plus form_source and tour_name on generate_lead.
 *
 * Never put the visitor's name, phone, email or message into these events: Google Analytics
 * forbids personal data, and WhatsApp links carry the visitor's details in their ?text= part,
 * which is why the link URL itself is not sent.
 */

type EventParams = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(event: string, params: EventParams = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}

const linkLocation = (el: Element): string => {
  if (el.closest('[data-track-location]')) {
    return (el.closest('[data-track-location]') as HTMLElement).dataset.trackLocation || 'page';
  }
  if (el.closest('[role="dialog"], [aria-modal="true"]')) return 'popup';
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  return 'page';
};

let installed = false;

/** One document-level listener catches every WhatsApp, phone and email link, including ones added later. */
export function installClickTracking(): void {
  if (installed || typeof document === 'undefined') return;
  installed = true;
  document.addEventListener(
    'click',
    e => {
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute('href') || '';
      let event: string | undefined;
      if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com)\//i.test(href)) event = 'whatsapp_click';
      else if (/^tel:/i.test(href)) event = 'phone_click';
      else if (/^mailto:/i.test(href)) event = 'email_click';
      if (!event) return;
      trackEvent(event, { link_location: linkLocation(link) });
    },
    { capture: true }
  );
}
