/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
  // Pages of the old tjfmotionpictures.com that have a new address
  async redirects() {
    return [
      { source: "/old-filmography", destination: "/filmography" },
      { source: "/behind-the-scenes", destination: "/gallery" },
      { source: "/media1", destination: "/media" },
      { source: "/copy-of-media", destination: "/media" },
    ].map((redirect) => ({ ...redirect, permanent: true }));
  },
};

module.exports = nextConfig;
