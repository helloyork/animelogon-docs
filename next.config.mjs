import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  images: {
    // 1280 and 2560: the homepage's windows are shown 1280 wide and their pictures are 2560, so that
    // the text in them stays sharp at 100 % and at 200 %.
    deviceSizes: [640, 828, 1080, 1280, 1920, 2560, 3840],
    qualities: [75, 90],
  },
  // The documentation is in two blocks and has no page above them: its address opens the user guide.
  redirects: () =>
    ['', '/en'].map((prefix) => ({
      source: `${prefix}/docs`,
      destination: `${prefix}/docs/guide`,
      permanent: false,
    })),
};

export default withMDX(config);
