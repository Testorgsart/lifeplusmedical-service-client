// Per-interface settings. INTERFACE must match a key the API returns in /api/auth/me `interfaces`.
export const APP_TITLE = 'Service';
export const INTERFACE = 'service';

// Add a nav entry per screen as you build it (see PLAN.md › Screens).
export const NAV: { to: string; label: string }[] = [{ to: '/', label: 'Home' }];
