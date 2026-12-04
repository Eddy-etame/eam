import { readFileSync } from 'node:fs'
import path from 'node:path'
import { siteConfig } from '@/lib/site.config'

/**
 * /llms.txt — written once in src/content/llms.txt with the brand origin, and
 * served on whatever origin the site really answers on (site.config). Its
 * sixty-odd links can therefore never point at a dead address when the domain
 * moves: on 2026-12-04 the site went live on an interim address while the
 * file, then static in /public, still sent answer engines to a 402.
 * Rendered at build time (force-static): no file is read at request time.
 */
export const dynamic = 'force-static'

const BRAND_ORIGIN = 'https://eam-agency.vercel.app'

export function GET() {
  const source = readFileSync(path.join(process.cwd(), 'src', 'content', 'llms.txt'), 'utf8')
  return new Response(source.split(BRAND_ORIGIN).join(siteConfig.url), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
