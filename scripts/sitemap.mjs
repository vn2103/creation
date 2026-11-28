import { writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'
import { articles, experiments, projects } from '../src/content.js'

const site = loadEnv('production', process.cwd()).VITE_SITE_URL
const escapeXml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const today = new Date().toISOString().slice(0,10)
const routes = ['/', '/home', '/about', '/work', '/lab', '/journal', '/playground', '/services', '/contact', '/resume',
  ...projects.map(item => '/work/' + item.slug),
  ...experiments.map(item => '/lab/' + item.slug),
  ...articles.filter(item => item.published && item.date && item.date <= today).map(item => '/journal/' + item.slug),
]
const sitemap = site ? routes.map(path => `  <url><loc>${escapeXml(new URL(path, site).href)}</loc></url>`).join('\n') : ''
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`)
await writeFile('dist/robots.txt', site ? `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site).href}\n` : 'User-agent: *\nDisallow: /\n')
