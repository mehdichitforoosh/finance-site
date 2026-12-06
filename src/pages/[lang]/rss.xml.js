import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { LANGS, SITE, t } from '../../i18n';

export function getStaticPaths() { return LANGS.map((lang) => ({ params: { lang } })); }
export async function GET(context) {
  const lang = context.params.lang;
  const posts = (await getCollection('blog', (p) => p.id.startsWith(`${lang}/`))).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: SITE.name[lang], description: t[lang].metaDesc, site: context.site, customData: `<language>${lang}</language>`,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/${lang}/blog/${p.id.split('/')[1]}/` })),
  });
}
