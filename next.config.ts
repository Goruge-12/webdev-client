import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_HTTP_SERVER:
      process.env.NODE_ENV === "production"
        ? "https://kambaz-ch6-server.onrender.com"
        : "http://localhost:4000",
  },
};

export default nextConfig;
