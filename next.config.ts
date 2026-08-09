import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Dev-only. Next blocks cross-origin requests to dev resources (the HMR
   * socket, dev fonts, the error overlay) unless the requesting host is
   * allowlisted. Testing on a phone hits the dev server over the LAN IP rather
   * than localhost, so those requests 403 and the page never hydrates cleanly —
   * which shows up as "the navigation doesn't work on mobile".
   *
   * Private ranges are wildcarded so a new DHCP lease doesn't break it again.
   * No effect on production builds.
   */
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.16.*.*"],
};

export default nextConfig;
