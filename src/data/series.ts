import type { ImageMetadata } from 'astro';
import rblCover from '../content/posts/robots-being-loved-0/cover.jpg';

export type Series = {
  title: string;
  subtitle?: string;
  description: string;
  status: 'ongoing' | 'complete';
  lang: 'ko' | 'en';
  cover?: ImageMetadata;
  origin?: { name: string; url: string };
};

// Key = the `series:` value used in post frontmatter.
export const seriesList: Record<string, Series> = {
  'robots-being-loved': {
    title: 'Robots Being Loved',
    subtitle: '사랑받는 로봇들에 대하여',
    description:
      '사람들에게 사랑받았던 로봇들은 무엇이 달랐을까. 그 로봇들을 하나씩 꺼내 보며, 왜 사랑받았는지, 그리고 나는 어떤 로봇을 만들고 싶은지 고민해 본 연재.',
    status: 'complete',
    lang: 'ko',
    cover: rblCover,
    origin: { name: 'ChillBot', url: 'https://chillbot.weaven.io/' },
  },
};
