import type { AppLanguages } from '../../i18n/resources';
import type { DynamicSeoData, SeoCopy } from './types';

const DEFAULT_SEO: Record<AppLanguages, SeoCopy> = {
  en: {
    title: 'Nekosu! — A free and open rhythm game server',
    description:
      'Nekosu! is a free and open rhythm game server with support for both stable and lazer clients and RX/AP pp calculation, designed to offer a freer rhythm experience.',
  },
};

const STATIC_SEO: Record<string, Record<AppLanguages, SeoCopy>> = {
  '/rankings': {
    en: {
      title: 'Player and team rankings | Nekosu!',
      description: 'Explore Nekosu! player, country and team rankings across supported game modes.',
    },
  },
  '/teams': {
    en: {
      title: 'Teams | Nekosu!',
      description: 'Discover and join player teams in the Nekosu! community.',
    },
  },
  '/beatmapsets': {
    en: {
      title: 'Browse beatmaps | Nekosu!',
      description: 'Search and discover beatmapsets for every supported game mode.',
    },
  },
  '/how-to-join': {
    en: {
      title: 'How to join Nekosu!',
      description: 'Follow the setup guide to connect your client to the Nekosu! server.',
    },
  },
  '/login': {
    en: { title: 'Sign in | Nekosu!', description: 'Sign in to your Nekosu! account.' },
  },
  '/register': {
    en: { title: 'Create an account | Nekosu!', description: 'Create a Nekosu! player account.' },
  },
  '/client-verifications/create': {
    en: {
      title: 'Client login verification | Nekosu!',
      description: 'Allow the stable client to log in and count this device as trusted.',
    },
  },
};

const getDynamicSeo = (
  language: AppLanguages,
  pathname: string,
  data: DynamicSeoData
): SeoCopy | null => {
  if (/^\/users\/[^/]+$/.test(pathname)) {
    const username = data.user?.username;
    return {
      title: `${username ?? 'Player profile'} | Nekosu!`,
      description: `View ${username ?? 'this player'}'s scores, rankings and recent activity on Nekosu!.`,
    };
  }

  if (/^\/(?:beatmaps|beatmapsets)\/\d+$/.test(pathname)) {
    const beatmapset = data.beatmapset;
    if (beatmapset) {
      const name = `${beatmapset.artist} — ${beatmapset.title}`;
      return {
        title: `${name} | Nekosu! beatmap`,
        description: `View the beatmap ${name}, mapped by ${beatmapset.creator}.`,
      };
    }

    return { title: 'Beatmap | Nekosu!', description: 'View beatmap details and rankings.' };
  }

  if (/^\/teams\/[^/]+$/.test(pathname)) return STATIC_SEO['/teams'][language];
  if (/^\/scores\/\d+$/.test(pathname)) {
    return {
      title: 'Score | Nekosu!',
      description: 'View score details and replay information.',
    };
  }

  return null;
};

export const getSeoCopy = (
  language: AppLanguages,
  pathname: string,
  data: DynamicSeoData
): SeoCopy =>
  getDynamicSeo(language, pathname, data) ??
  STATIC_SEO[pathname]?.[language] ??
  DEFAULT_SEO[language];
