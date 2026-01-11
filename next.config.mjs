/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'slelguoygbfzlpylpxfs.supabase.co',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'media.geeksforgeeks.org',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'ugc.futurelearn.com',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'ieltsmaterial-content.s3.ap-south-1.amazonaws.com',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'rockytopsportsworld.com',
          port: '',
          pathname: '/**',
        },
      ],
    },
};

export default nextConfig;
