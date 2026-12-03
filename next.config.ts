import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/redirects";

const nextConfig: NextConfig = {
  // Legacy paths, including /ceni-i-finansirane, answer with 301.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return legacyRedirects();
  },
};

export default nextConfig;
