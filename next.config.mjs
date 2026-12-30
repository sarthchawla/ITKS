import { withContentlayer } from "next-contentlayer";

const isDevDeploy = process.env.DEPLOY_MODE === "dev";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  experimental: {
    mdxRs: true,
  },
  output: "export",
  trailingSlash: true,
  outputFileTracing: true,
  ...(isDevDeploy && {
    productionBrowserSourceMaps: true,
    reactStrictMode: true,
    webpack: (config) => {
      config.optimization.minimize = false;
      config.devtool = "source-map";
      return config;
    },
  }),
};

export default withContentlayer(nextConfig);
