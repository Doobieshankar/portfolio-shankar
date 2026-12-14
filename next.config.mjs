/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old multi-page URLs now point at sections of the single page.
  async redirects() {
    return ["about", "projects", "contact"].map((s) => ({
      source: `/user/${s}`,
      destination: `/#${s}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
