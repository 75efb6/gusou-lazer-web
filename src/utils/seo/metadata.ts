import type { Metadata } from 'next';
import type { AppLanguages } from '../../i18n/resources';
import { getSeoCopy } from './copy';
import { getLocalizedPath, PRIVATE_PATHS } from './paths';
import type { DynamicSeoData } from './types';

export const createPageMetadata = (
  language: AppLanguages,
  pathname: string,
  data: DynamicSeoData = {}
): Metadata => {
  const copy = getSeoCopy(language, pathname, data);
  const canonical = getLocalizedPath(language, pathname);
  const shouldIndex = !PRIVATE_PATHS.some((pattern) => pattern.test(pathname));
  const image = data.user?.avatar_url || data.beatmapset?.covers?.cover || '/logo.webp';

  return {
    title: copy.title,
    description: copy.description,
    keywords: ['Nekosu!', 'stable', 'lazer', 'beatmaps', 'rankings', 'rhythm game'],
    alternates: {
      canonical,
      languages: {
        en: getLocalizedPath('en', pathname),
        'x-default': getLocalizedPath('en', pathname),
      },
    },
    robots: {
      index: shouldIndex,
      follow: shouldIndex,
      googleBot: {
        index: shouldIndex,
        follow: shouldIndex,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'Nekosu!',
      title: copy.title,
      description: copy.description,
      url: canonical,
      locale: 'en_US',
      alternateLocale: ['en_US'],
      images: [{ url: image, alt: copy.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
      images: [image],
    },
  };
};
