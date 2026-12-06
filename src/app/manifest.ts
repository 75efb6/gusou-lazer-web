import type { MetadataRoute } from 'next';

const manifest = (): MetadataRoute.Manifest => ({
  name: 'Nekosu!',
  short_name: 'Nekosu!',
  description:
    'Nekosu! is a free and open rhythm game server with support for both stable and lazer clients and RX/AP pp calculation, designed to offer a freer rhythm experience.',
  start_url: '/',
  display: 'standalone',
  background_color: '#18191f',
  theme_color: '#5ca9e5',
  icons: [
    {
      src: '/favicon.png',
      sizes: '256x256',
      type: 'image/png',
    },
  ],
});

export default manifest;
