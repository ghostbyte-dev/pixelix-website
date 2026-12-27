import type { NextConfig } from "next";
import { withPlausibleProxy } from "next-plausible";

const nextConfig: NextConfig = {
  output: "standalone",
};

export default withPlausibleProxy({
  src: "https://plausible.ghostbyte.dev/js/script.hash.outbound-links.js",
})(nextConfig);
