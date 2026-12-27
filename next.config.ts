import type { NextConfig } from "next";
import { withPlausibleProxy } from "next-plausible";

const nextConfig: NextConfig = {
  output: "standalone",
};

export default withPlausibleProxy({
  src: "https://plausible.ghostbyte.dev/js/pa-0QfJNglqR5UImXzZUJcq7.js",
})(nextConfig);
