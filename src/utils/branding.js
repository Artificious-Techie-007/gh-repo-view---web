// Everything here is overridable per Vercel project via environment
// variables — this is what lets the exact same codebase serve more than
// one organization. Defaults below are Lead City Voices', so the existing
// deployment keeps working with zero new env vars set.
//
// To onboard another organization: set VITE_ORG_NAME, VITE_ORG_TAGLINE,
// and VITE_LOGO_PATH on their Vercel project (alongside their own
// APPS_SCRIPT_URL / APPS_SCRIPT_SECRET). Drop their logo file in /public
// and point VITE_LOGO_PATH at it.

export const ORG_NAME = import.meta.env.VITE_ORG_NAME || 'Lead City Voices'
export const ORG_TAGLINE =
  import.meta.env.VITE_ORG_TAGLINE || 'Operating System for the Merlins ⚡'
export const LOGO_PATH = import.meta.env.VITE_LOGO_PATH || '/logo-lcv.png'
