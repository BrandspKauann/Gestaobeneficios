// Bindings for the optional Workers build. Keep DOM fetch types intact in the browser.
declare module "cloudflare:workers" {
  export const env: { DB?: import("@cloudflare/workers-types").D1Database };
}
