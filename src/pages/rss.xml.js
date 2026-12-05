import rss, { pagesGlobToRssItems } from '@astrojs/rss';

export async function GET(context) { 
    return rss({
        title: 'Asstro Learner | Blog',
        description: 'My journey eating Asstro',
        site: context.site,
        items: await pagesGlobToRssItems(import.meta.glob('./**/*.md')),
        customData: `<language>en-gb</language>`,
    });
}