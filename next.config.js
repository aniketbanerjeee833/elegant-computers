// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,

//   devIndicators: false,

//   images: {
//     formats: ["image/avif", "image/webp"],
//   },
// };

// module.exports = nextConfig;
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  devIndicators: false,

  // lets your phone load styles and scripts from the dev server
  // allowedDevOrigins: ["192.168.29.2"],
allowedDevOrigins: ["192.168.1.45"],
  // production: hide the "X-Powered-By: Next.js" header
  poweredByHeader: false,

  // production: remove console.log, keep console.error and console.warn
  compiler: {
    removeConsole: { exclude: ["error", "warn"] },
  },

  images: {
    formats: ["image/avif", "image/webp"],
  },
};

module.exports = nextConfig;