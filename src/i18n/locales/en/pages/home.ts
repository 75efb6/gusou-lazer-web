export const homePage = {
  hero: {
    tagline: 'A free and open rhythm experience',
    descriptionPrefix: 'Nekosu! is a rhythm game server with ',
    descriptionHighlight: 'support for lazer clients',
    descriptionSuffix: ' and RX/AP pp calculation, designed to offer a freer rhythm experience.',
    statusOperational: 'All services are operational',
    statusCommunity: 'Join our Discord community for support and updates',
    joinCta: 'Join Now',
    viewProfile: 'View profile',
    viewRankings: 'View rankings',
    register: 'Sign up',
    login: 'Sign in',
    featuresTitle: 'Feature highlights',
    featuresSubtitle: 'Discover the rich features and services we provide for you',
    community: {
      discord: 'Discord',
      discordTag: 'Nekosu!',
    },
  },

  features: {
    items: [
      {
        title: 'Cross-platform support',
        content:
          'Nekosu! supports multiple desktop and mobile platforms, so you can enjoy rhythm gaming across your devices.',
        imageAlt: 'Cross-platform support',
      },
      {
        title: 'Active community support',
        content:
          'Our official Discord server provide the perfect place to ask for help, share highlights, or just hang out.',
        imageAlt: 'Active community support',
      },
      {
        title: 'Ultimate customization',
        content:
          'Freely change your username, upload custom banners, and create a dazzling profile and signature—let your creativity run wild.',
        imageAlt: 'Ultimate customization',
      },
      {
        title: 'Ruleset leaderboards',
        content:
          'We support <customRulesetLink>custom ruleset</customRulesetLink> score calculations and submissions, plus robust leaderboard support.',
        imageAlt: 'Ruleset leaderboards',
      },
    ],
  },
} as const;
