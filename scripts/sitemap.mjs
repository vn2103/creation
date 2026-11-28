import { copyFile, mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { loadEnv } from 'vite'
import { projects } from '../src/content.js'

const configuredUrl = loadEnv('production', process.cwd()).VITE_SITE_URL
const site = configuredUrl && configuredUrl.replace(/\/$/, '') + '/'
const escapeXml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const routes = ['/', '/home', '/about', '/work', '/services', '/contact', '/resume',
  ...projects.map(item => '/work/' + item.slug),
]
const sitemap = site ? routes.map(path => `  <url><loc>${escapeXml(new URL(path.slice(1), site).href)}</loc></url>`).join('\n') : ''
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`)
await writeFile('dist/robots.txt', site ? `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', site).href}\n` : 'User-agent: *\nDisallow: /\n')


if (process.env.BUILD_FOR_GITHUB_PAGES === '1') {
  // GitHub Pages serves directory indexes for known routes and 404.html for unknown ones.
  for (const route of routes.slice(1)) {
    if (!/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(route)) {
      throw new Error(`Invalid Pages route: ${route}`)
    }
    const directory = join('dist', route.slice(1))
    await mkdir(directory, { recursive: true })
    await copyFile('dist/index.html', join(directory, 'index.html'))
  }
  await copyFile('dist/index.html', 'dist/404.html')
}
