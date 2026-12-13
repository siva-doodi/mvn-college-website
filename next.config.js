/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "standalone",

    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
            {
                protocol: "https",
                hostname: "api.mvnjsrvr.in",
            },
            {
                protocol: "https",
                hostname: "mvnjsrvr.in",
            },
        ],
    },

    async headers() {
        return [
            {
                source: "/",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "no-store, no-cache, must-revalidate, max-age=0, s-maxage=0",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;