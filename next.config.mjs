/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/contact", destination: "/request", permanent: true },
      { source: "/contact-us", destination: "/request", permanent: true },
      { source: "/forms", destination: "/request", permanent: true },
      { source: "/services", destination: "/journeys", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/official-instagram", destination: "/newsroom", permanent: true },
      { source: "/newsroom/instagram-account-update", destination: "/newsroom", permanent: true },
      { source: "/tours/stillness", destination: "/journeys/stillness", permanent: true },
      { source: "/journeys/renewed", destination: "/journeys/exhausted", permanent: true },
      { source: "/journeys/ex6", destination: "/journeys/the-complete-restoration", permanent: true },
      { source: "/journeys/ex9", destination: "/journeys/pure-decompression", permanent: true },
      { source: "/journeys/rn9", destination: "/journeys/beach-then-wilderness", permanent: true },
      { source: "/journeys/st6", destination: "/journeys/stillness", permanent: true },
      { source: "/journeys/st9", destination: "/journeys/stillness", permanent: true },
      { source: "/journeys/ex11", destination: "/journeys/the-complete-restoration", permanent: true },
      { source: "/journeys/yakushima-silence", destination: "/journeys/the-complete-restoration", permanent: true },
    ];
  },
};

export default nextConfig;
