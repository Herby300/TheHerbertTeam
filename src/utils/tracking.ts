/**
 * Single tracking entry point. Components call `track(...)` and never touch
 * fbq or gtag directly, which keeps consent gating a one-file change later.
 */

export type TrackEvent =
  | 'form_submit'
  | 'schedule_click'
  | 'phone_click'
  | 'text_click'
  | 'email_click'
  | 'begin_application'
  | 'view_loan_program'
  | 'open_guide_form'
  | 'download_guide'
  | 'newsletter_signup'
  | 'playbook_landing_view'
  | 'playbook_cta_click'
  | 'playbook_form_submit'
  | 'playbook_download_click';

type EventMap = {
  /** Standard or custom Meta event. Omit when no Meta pixel call should fire. */
  meta?: string;
  /** GA4 event name. Omit when GA4 gets a separate event (see trackEvent). */
  ga4?: string;
  /** Meta Pixel method. Custom events must use trackCustom, not track. */
  metaMethod?: 'track' | 'trackCustom';
  /** Merged into the Meta payload after caller params (wins on key conflicts). */
  metaParams?: Record<string, unknown>;
};

const EVENTS: Record<TrackEvent, EventMap> = {
  // GA4 gets generate_lead (with form_name) from trackLead(), never from a click.
  form_submit: { meta: 'Lead' },
  // Opening the calendar is interest only — not a completed appointment.
  schedule_click: { ga4: 'schedule_click' },
  phone_click: { meta: 'Contact', ga4: 'click_to_call' },
  text_click: { meta: 'Contact', ga4: 'click_to_text' },
  email_click: { meta: 'Contact', ga4: 'email_click' },
  // Outbound Primis /apply CTA — not a completed application.
  // Use standard ViewContent (public fbq track). Custom ApplicationLinkClick is
  // cancelled by Meta EventValidation before a facebook.com/tr request is sent.
  begin_application: {
    meta: 'ViewContent',
    ga4: 'begin_application',
    metaMethod: 'track',
    metaParams: {
      content_name: 'application_portal',
      content_category: 'application_start',
    },
  },
  view_loan_program: { meta: 'ViewContent', ga4: 'view_loan_program' },
  // Opening the guide form is interest, not a lead. `download_guide` is reserved
  // for the submission itself, so Meta never optimises against a mere click.
  open_guide_form: { meta: 'ViewContent', ga4: 'open_guide_form' },
  download_guide: { meta: 'Lead', ga4: 'download_guide' },
  newsletter_signup: { meta: 'CompleteRegistration', ga4: 'newsletter_signup' },
  playbook_landing_view: { meta: 'ViewContent', ga4: 'playbook_landing_view' },
  playbook_cta_click: { meta: 'ViewContent', ga4: 'playbook_cta_click' },
  playbook_form_submit: { meta: 'Lead', ga4: 'playbook_form_submit' },
  playbook_download_click: { meta: 'ViewContent', ga4: 'playbook_download_click' },
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    herbertTrack?: (event: TrackEvent, params?: Record<string, unknown>) => void;
    /** Set by DeferredThirdParty when GA4 is allowed on this host (live site or ?ga_debug=1). */
    __herbertGa4?: boolean;
    /** Guards Meta standard PageView to a single fire per page load. */
    __herbertMetaPageView?: boolean;
  }
}

/** Incremented once per user click (capture phase) so delegated + element handlers share an id. */
let gestureId = 0;
const gestureFired = new Set<string>();

/**
 * Call from a capture-phase click listener so every handler in the same click
 * shares one gesture id. Prevents double Meta/GA4 fires when both a delegated
 * `[data-track]` listener and an element-level handler call `track`.
 */
export function noteUserGesture(): void {
  gestureId += 1;
  gestureFired.clear();
}

/**
 * Fires the mapped Meta and GA4 events. Never throws and never blocks
 * navigation — a failed tracking call must not cost a lead.
 */
export function track(event: TrackEvent, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;

  const mapping = EVENTS[event];
  if (!mapping) return;

  const dedupeKey = `${gestureId}:${event}`;
  if (gestureFired.has(dedupeKey)) return;
  gestureFired.add(dedupeKey);

  try {
    if (mapping.meta && typeof window.fbq === 'function') {
      const metaMethod = mapping.metaMethod ?? 'track';
      const metaPayload = { ...params, ...mapping.metaParams };
      window.fbq(metaMethod, mapping.meta, metaPayload);
    }
  } catch {
    /* tracking must never break the page */
  }

  if (mapping.ga4) trackEvent(mapping.ga4, params);
}

/**
 * Sends one GA4 event. Does nothing when gtag is not loaded (localhost and
 * preview hosts without ?ga_debug=1). Never pass names, emails, phone numbers,
 * loan amounts or typed form values in params.
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', name, params);
  } catch {
    /* tracking must never break the page */
  }
}

const PENDING_LEAD_KEY = 'herbert_pending_lead';
const PENDING_LEAD_MAX_AGE_MS = 10 * 60 * 1000;

/** GA4 generate_lead, fired once per successful form submission. */
export function trackLead(formName: string, pagePath: string = window.location.pathname): void {
  trackEvent('generate_lead', { form_name: formName, page_path: pagePath });
}

/**
 * For forms whose CRM success setting redirects to a thank-you page: remember
 * the form until the thank-you page (or a fallback timer) fires the lead.
 * Whoever claims the stored entry first fires it, so a submission counts once.
 */
export function deferLead(formName: string, fallbackMs = 4000): void {
  const pagePath = window.location.pathname;
  try {
    sessionStorage.setItem(
      PENDING_LEAD_KEY,
      JSON.stringify({ form_name: formName, page_path: pagePath, at: Date.now() })
    );
  } catch {
    trackLead(formName, pagePath);
    return;
  }
  // If no redirect happens (or the redirect stays inside the iframe), fire here.
  window.setTimeout(() => {
    if (claimPendingLead()) trackLead(formName, pagePath);
  }, fallbackMs);
}

/** Removes and returns the pending lead, or null if none (or too old). */
function claimPendingLead(): { form_name: string; page_path: string } | null {
  try {
    const raw = sessionStorage.getItem(PENDING_LEAD_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(PENDING_LEAD_KEY);
    const data = JSON.parse(raw) as { form_name?: string; page_path?: string; at?: number };
    if (!data.form_name || !data.at || Date.now() - data.at > PENDING_LEAD_MAX_AGE_MS) return null;
    return { form_name: data.form_name, page_path: data.page_path ?? '' };
  } catch {
    return null;
  }
}

/** Call on page load in the top window: fires a lead carried over from a form redirect. */
export function flushPendingLead(): void {
  if (window.top !== window.self) return;
  const lead = claimPendingLead();
  if (lead) trackLead(lead.form_name, lead.page_path);
}

/** Where a clicked contact link sits, for click_to_call / click_to_text. */
export function linkLocation(el: Element): string {
  if (el.closest('[data-mobile-contact-bar]')) return 'sticky_button';
  if (el.closest('nav[aria-label="Mobile"]')) return 'mobile_menu';
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  return 'body';
}

export { EVENTS };
