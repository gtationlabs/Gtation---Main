export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "gtation-theme";
export const DEFAULT_THEME: Theme = "light";

/** Browser bar colour per theme (matches --bg). */
export const THEME_COLOR: Record<Theme, string> = { dark: "#0B0F0D", light: "#F2F6F3" };

/**
 * Runs in <head> before the page paints, so a saved light theme never flashes dark first.
 * Kept as a string because it must be inline (the CSP allows inline scripts).
 */
export const themeInitScript = `(function(){var t="${DEFAULT_THEME}";try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");if(s==="light"||s==="dark")t=s}catch(e){}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?"${THEME_COLOR.light}":"${THEME_COLOR.dark}")})();`;
