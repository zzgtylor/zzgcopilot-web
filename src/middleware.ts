import { NextResponse, type NextRequest } from 'next/server'

const SANITY_STUDIO_URL = 'https://zzgcopilot.sanity.studio/'

async function managedRedirect(pathname: string): Promise<{ targetPath: string; statusCode: number } | null> {
    const projectId = process.env.SANITY_PROJECT_ID || 'o9d9rhdt'
    const dataset = process.env.SANITY_DATASET || 'production'
    const url = new URL(`https://${projectId}.api.sanity.io/v2026-08-07/data/query/${dataset}`)
    url.searchParams.set('query', '*[_type == "redirect" && enabled == true && sourcePath == $path][0]{targetPath,statusCode}')
    url.searchParams.set('$path', JSON.stringify(pathname))
    try {
        const response = await fetch(url)
        if (!response.ok) return null
        return (await response.json() as { result?: { targetPath: string; statusCode: number } }).result || null
    } catch { return null }
}

export default async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl

    if (/^\/en(?:-assets)?(?:\/|$)/.test(pathname)) {
        if (!['GET', 'HEAD'].includes(request.method)) return new NextResponse(null, { status: 405 })
        const upstream = new URL('https://zzgcopilot-vercel-preview.vercel.app')
        upstream.pathname = pathname
        upstream.search = request.nextUrl.search
        return NextResponse.rewrite(upstream, { request: { headers: new Headers({ accept: request.headers.get('accept') || '*/*' }) } })
    }
    if (pathname === '/api/waitlist') return NextResponse.next()

    if ((pathname.startsWith('/admin') && pathname !== '/admin/engagement' && pathname !== '/admin/analytics') || pathname === '/login' || pathname === '/register') {
        return NextResponse.redirect(SANITY_STUDIO_URL, 307)
    }

    if (pathname.startsWith('/api/admin')) {
        return NextResponse.json({ error: '原 Cloudflare 内容后台已停用，请使用 Sanity Studio。' }, { status: 410 })
    }

    if ((pathname === '/' || pathname.startsWith('/tutorials/') || pathname.startsWith('/pages/')) && ['classic', 'minimal', 'editorial', 'forest'].includes(request.nextUrl.searchParams.get('templatePreview') || '')) {
        const response = NextResponse.next()
        response.headers.set('X-Robots-Tag', 'noindex, nofollow')
        response.headers.set('Cache-Control', 'private, no-store')
        return response
    }

    if (pathname === '/sitemap.xml') return NextResponse.rewrite(new URL('/api/sitemap', request.url))

    if (pathname === '/home-catalog.ttf' || pathname === '/home-share.png') return NextResponse.next()
  if (/^\/home-cjk-(?:(?:[0-4]|extra)\.ttf|LICENSE\.txt)$/.test(pathname)) return NextResponse.next()

    if (/^\/tutorials(?:\/(?:excel|powerpoint-software-complete-guide|word-software-complete-guide))?$/.test(pathname) || /^\/course-figures\/[\w-]+\.png$/.test(pathname)) return NextResponse.next()
    if (pathname === '/about' || pathname === '/privacy-policy') return NextResponse.rewrite(new URL(`/pages${pathname}`, request.url))

    const redirect = await managedRedirect(pathname)
    if (redirect?.targetPath) return NextResponse.redirect(new URL(redirect.targetPath, request.url), redirect.statusCode === 307 ? 307 : 308)

    if (
        pathname === '/word-tutorial' ||
        pathname.startsWith('/word-tutorial/') ||
        pathname === '/tutorials/word' ||
        pathname.startsWith('/tutorials/word/')
    ) {
        return NextResponse.redirect(
            new URL('/tutorials/word-software-complete-guide', request.url),
            308
        )
    }

    if (
        pathname === '/' ||
        pathname === '/tyler-home.html' ||
        pathname === '/index.html' ||
        pathname.startsWith('/api') ||
        pathname === '/admin/engagement' ||
        pathname === '/admin/analytics' ||
        pathname === '/account' ||
        pathname === '/tutorials' ||
        pathname.startsWith('/_next') ||
        pathname.startsWith('/tutorials/') ||
        pathname.startsWith('/pages/') ||
        pathname === '/favicon.ico'
        || pathname === '/robots.txt'
    ) {
        return NextResponse.next()
    }

    return NextResponse.rewrite(new URL('/', request.url))
}

export const config = {
    matcher: ['/:path*'],
}
