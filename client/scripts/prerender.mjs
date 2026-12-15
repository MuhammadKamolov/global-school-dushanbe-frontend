// Последний шаг сборки: для каждой страницы и языка кладёт в dist готовый HTML,
// а рядом — sitemap.xml, robots.txt и 404.html.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import {
    ALIASES,
    DEFAULT_LANGUAGE,
    LANGUAGES,
    PAGES,
    SITE_URL,
    localizedPath,
    pageUrl,
    renderNotFound,
    renderPage,
} from '../dist-ssr/entry-server.js';

const DIST = new URL('../dist/', import.meta.url).pathname;

// Vercel — временный сайт для показа. Google не должен запомнить его вместо настоящего.
const isDemo = Boolean(process.env.VERCEL);

// Комментарии из index.html посетителю не нужны
const template = (await readFile(join(DIST, 'index.html'), 'utf8')).replace(/<!--[\s\S]*?-->\s*/g, '');

const replaceOnce = (text, search, value) => {
    if (text.split(search).length !== 2) {
        throw new Error(`prerender: в index.html должно быть ровно одно «${search}»`);
    }
    return text.replace(search, () => value);
};

const buildHtml = ({ head, html }, language, path) => {
    let page = replaceOnce(template, '<html lang="ru">', `<html lang="${language}">`);
    page = replaceOnce(page, '<title>Global School Dushanbe</title>', head);
    return replaceOnce(page, '<div id="root"></div>', `<div id="root" data-page="${path}">${html}</div>`);
};

const save = async (file, content) => {
    const target = join(DIST, file);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, content);
};

for (const language of LANGUAGES) {
    for (const page of PAGES) {
        const path = localizedPath(page.path, language);
        const html = buildHtml(await renderPage(page, language, isDemo), language, path);
        await save(join(path, 'index.html'), html);

        // Запасные адреса (/home, /education) отдают ту же страницу, canonical ведёт на основной
        for (const { from } of ALIASES.filter(alias => alias.to === page.path)) {
            await save(join(localizedPath(from, language), 'index.html'), html);
        }
    }
}

await save('404.html', buildHtml(await renderNotFound(), DEFAULT_LANGUAGE, '404'));

const alternates = path =>
    [
        ...LANGUAGES.map(l => [l, pageUrl(path, l)]),
        ['x-default', pageUrl(path, DEFAULT_LANGUAGE)],
    ]
        .map(([lang, url]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url}" />`)
        .join('\n');

const urls = PAGES.flatMap(page =>
    LANGUAGES.map(
        l => `  <url>\n    <loc>${pageUrl(page.path, l)}</loc>\n${alternates(page.path)}\n  </url>`
    )
);

await save(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
);
await save('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(
    `prerender: ${urls.length} страниц, домен ${SITE_URL}` +
        (isDemo ? ' (демо на Vercel: noindex, в поиск не попадёт)' : '')
);
