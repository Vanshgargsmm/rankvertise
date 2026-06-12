// Static export so the site can be served by GitLab Pages, Vercel, or any static host.
// basePath is applied only on GitLab CI (Pages serves at /rankvertise).
// Local dev, Vercel, and other hosts serve from the root.
const isGitLabCI = process.env.GITLAB_CI === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["three"],
  output: "export",
  basePath: isGitLabCI ? "/rankvertise" : "",
  images: { unoptimized: true },
};

export default nextConfig;
