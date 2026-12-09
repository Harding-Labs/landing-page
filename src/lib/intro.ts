// State shared by the intro splash: the boot script below, splash.css, and
// LoadingAnimation.tsx. The class names are also written out in splash.css.

export const INTRO_STORAGE_KEY = "hl-loader-played";

/** Splash is over (or skipped): CSS removes it from the page. */
export const INTRO_DONE_CLASS = "loader-done";
/** Splash is still playing: the hero entrance waits underneath it. */
export const INTRO_HOLD_CLASS = "intro-hold";
/** Lockup is flying to the header: the header's own copy stays hidden. */
export const INTRO_DOCKING_CLASS = "intro-docking";

// Matches the splash-failsafe delay in splash.css. If hydration never
// arrives, the hero entrance is released as the CSS failsafe fades the splash.
const HOLD_FAILSAFE_MS = 3600;

// Runs in <head>, before first paint. The splash only plays on the home
// page: someone opening a shared blueprint or the booking page goes straight
// to it. Repeat visits in a session skip the splash; a first visit holds the
// hero entrance until the splash hands over. Visitors who prefer reduced
// motion get neither (CSS hides the splash).
export const introBootScript = `(function(){var c=document.documentElement.classList;if(location.pathname!=='/'){c.add('${INTRO_DONE_CLASS}');return}try{if(sessionStorage.getItem('${INTRO_STORAGE_KEY}')==='1'){c.add('${INTRO_DONE_CLASS}');return}}catch(e){}if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;c.add('${INTRO_HOLD_CLASS}');setTimeout(function(){c.remove('${INTRO_HOLD_CLASS}')},${HOLD_FAILSAFE_MS})})();`;
