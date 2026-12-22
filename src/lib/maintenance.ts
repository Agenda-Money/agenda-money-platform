// Maintenance mode shows the maintenance page in place of the whole site. It is OFF.
//
// To take the site down, set MAINTENANCE_DEFAULT to true below and deploy.
// (VITE_MAINTENANCE_MODE=true/false at build time overrides it if ever needed.)
//
//   VITE_MAINTENANCE_ETA="3:00 PM GMT"  optional: shown as "Expected back"

const MAINTENANCE_DEFAULT = false;

const flag = (import.meta.env.VITE_MAINTENANCE_MODE as string | undefined)?.trim();

export const MAINTENANCE_MODE = flag === "true" ? true : flag === "false" ? false : MAINTENANCE_DEFAULT;

export const MAINTENANCE_ETA = (import.meta.env.VITE_MAINTENANCE_ETA as string | undefined)?.trim() || "";
