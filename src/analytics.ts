import { inject } from "@vercel/analytics";

const basePath = import.meta.env.PUBLIC_VERCEL_OBSERVABILITY_BASEPATH;

inject(
  { framework: "astro", ...(basePath === undefined ? {} : { basePath }) },
  import.meta.env.PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG,
);
