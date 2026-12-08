import { game } from '$game';
import { CANONICAL_ORIGIN } from '$lib/seo';

/**
 * March7th fork: the Genshin build deployed at gsmusic.march7th.cn (PUBLIC_CANONICAL_ORIGIN, set
 * in vercel.json). Every other build of this repository keeps upstream's metadata untouched.
 */
export const MARCH7TH_ORIGIN = 'https://gsmusic.march7th.cn';
export const IS_MARCH7TH = game.id === 'genshin' && CANONICAL_ORIGIN === MARCH7TH_ORIGIN;

export const MARCH7TH_SITE_NAME = 'March7th · 三月七工具站';
export const MARCH7TH_HOME_DESCRIPTION =
  '原神琴谱练习与录制工具，用键盘或鼠标弹奏风物之诗琴、镜花之琴的曲子';

/** Ties the app to the March7th site and team entities declared on march7th.cn. */
export const MARCH7TH_LD = {
  inLanguage: 'zh-CN',
  isPartOf: {
    '@type': 'WebSite',
    '@id': 'https://march7th.cn/#website',
    name: MARCH7TH_SITE_NAME,
    url: 'https://march7th.cn/',
  },
  publisher: {
    '@type': 'Organization',
    '@id': 'https://march7th.cn/#org',
    name: 'March7thTeam',
    url: 'https://march7th.cn/',
  },
};
