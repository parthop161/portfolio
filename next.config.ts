import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the old Flask /resume link working.
  async redirects() {
    return [{ source: "/resume", destination: "/Parth_Sethi_Resume.pdf", permanent: true }];
  },
};

export default nextConfig;
