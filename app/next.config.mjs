/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode:false,
    webpack: (config) => {
        config.resolve.alias["onnxruntime-node"] = false;
        return config;
    },
    env: {
        NEXT_PUBLIC_SOCKET_URL: process.env.NEXT_PUBLIC_SOCKET_URL || "https://talk-now-bg24.onrender.com",
    },
};

export default nextConfig;
