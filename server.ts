import 'dotenv/config';
import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import {
  INITIAL_ARTICLES,
  INITIAL_CASE_STUDIES,
  INITIAL_SERVICES,
} from './src/server/seedData';

const PORT = 3000;
const WP_THEME_ROOT = path.resolve(process.cwd(), 'wordpress-theme', 'vidhi-chambers');

async function listThemeFilesRecursive(dir: string, base: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const files: string[] = [];
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        files.push(...(await listThemeFilesRecursive(full, base)));
      } else if (entry.isFile()) {
        files.push(path.relative(base, full).replace(/\\/g, '/'));
      }
    }
    return files.sort();
  } catch {
    return [];
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const urls = [
      '/',
      '/about',
      '/practice-areas',
      '/services',
      '/team',
      '/case-studies',
      '/resources',
      '/faq',
      '/contact',
      '/privacy-policy',
      '/terms',
      '/disclaimer',
      ...INITIAL_SERVICES.filter((s) => s.status === 'published').map((s) => `/services/${s.slug}`),
      ...INITIAL_CASE_STUDIES.filter((c) => c.status === 'published').map(
        (c) => `/case-studies/${c.slug}`
      ),
      ...INITIAL_ARTICLES.filter((a) => a.status === 'published').map((a) => `/resources/${a.slug}`),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${baseUrl}${u}</loc>
    <changefreq>weekly</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  });

  // Safe WordPress theme file browser for developer inspection
  app.get('/api/wordpress-theme/manifest', async (_req, res) => {
    const files = await listThemeFilesRecursive(WP_THEME_ROOT, WP_THEME_ROOT);
    res.json({ themeName: 'vidhi-chambers', files });
  });

  app.get('/api/wordpress-theme/file', async (req, res) => {
    const relPath = typeof req.query.path === 'string' ? req.query.path : '';
    if (!relPath) {
      res.status(400).json({ error: 'Missing path parameter.' });
      return;
    }
    const resolved = path.resolve(WP_THEME_ROOT, relPath);
    if (!resolved.startsWith(WP_THEME_ROOT + path.sep)) {
      res.status(403).json({ error: 'Invalid theme file path.' });
      return;
    }
    try {
      const content = await fs.readFile(resolved, 'utf-8');
      res.json({ path: relPath, content });
    } catch {
      res.status(404).json({ error: 'Theme file not found.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vidhi Chambers server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
