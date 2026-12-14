import { courses } from '@/components/home/courses'
import { SiteHeader } from '@/components/home/SiteHeader'
import { Search } from 'lucide-react'
import '../home.css'

export const metadata = { title: '全部教程 · ZZGCopilot', description: '浏览和搜索 Excel、PowerPoint 与 Word 中文实操教程。', alternates: { canonical: '/tutorials' } }

export default async function Tutorials({ searchParams }: { searchParams: Promise<{ q?: string; focus?: string }> }) {
  const params = await searchParams
  const query = typeof params.q === 'string' ? params.q.trim() : ''
  const term = query.toLowerCase().replace(/^ppt$/, 'powerpoint')
  const matches = courses.filter(c => `${c.title} ${c.summary}`.toLowerCase().includes(term))
  return <div className="office-home font-sans min-h-screen"><SiteHeader /><main className="bound py-12 catalog">
    <p className="overline">TUTORIAL LIBRARY</p>
    <h1 className="mt-3 mb-6 text-4xl font-bold">全部教程</h1>
    <form role="search" action="/tutorials" className="mb-8 flex max-w-lg items-center rounded-lg border px-3">
      <input className="min-w-0 flex-1 py-3" type="search" aria-label="搜索教程" placeholder="搜索教程或办公任务" name="q" defaultValue={query} autoFocus={params.focus === 'search'} />
      <button type="submit" aria-label="提交搜索" className="p-2"><Search size={18} /></button>
    </form>
    {matches.length ? <div className="catalog-grid">{matches.map(c => <article key={c.url}>
      <div className="catalog-meta">{c.time} 分钟</div><h2 className="my-3 text-xl font-bold"><a href={c.url}>{c.title}</a></h2><p>{c.summary}</p>
      <div className="catalog-bottom"><small>更新于 <time dateTime={c.date}>{c.date}</time></small><a href={c.url} aria-label={`开始阅读：${c.title}`}>开始阅读 <span aria-hidden="true">→</span></a></div>
    </article>)}</div> : <p>未找到匹配的教程。<a className="underline" href="/tutorials">查看全部教程</a></p>}
  </main></div>
}
