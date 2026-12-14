import { notFound } from 'next/navigation'
import { courses } from './home/courses'
import { SiteHeader } from './home/SiteHeader'
import '@/app/home.css'

export const infoTitles = new Map([['about', '关于本站'], ['privacy-policy', '隐私政策']])
const articles = new Map([
  ['excel', () => import('@/content/published/excel.json')],
  ['powerpoint-software-complete-guide', () => import('@/content/published/powerpoint-software-complete-guide.json')],
  ['word-software-complete-guide', () => import('@/content/published/word-software-complete-guide.json')],
  ['about', () => import('@/content/published/about.json')],
  ['privacy-policy', () => import('@/content/published/privacy-policy.json')],
])

export async function PublishedReader({ slug }: { slug: string }) {
  const load = articles.get(slug)
  if (!load) notFound()
  const { article } = (await load()).default
  const course = courses.find(c => c.url === `/tutorials/${slug}`)
  return <div className="office-home font-sans"><SiteHeader /><main className="mx-auto max-w-4xl px-5 py-10">
    <a className="quiet" href={course ? '/tutorials' : '/'}>← {course ? '全部教程' : '返回首页'}</a>
    <h1 className="my-5 text-3xl font-bold">{course?.title || infoTitles.get(slug)}</h1>
    {course && <p className="catalog-meta mb-8">{course.time} 分钟 · 更新于 <time dateTime={course.date}>{course.date}</time></p>}
    <article className="leading-relaxed break-words [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:font-semibold [&_p]:my-3 [&_img]:max-w-full [&_table]:block [&_table]:overflow-x-auto [&_td]:p-2 [&_pre]:overflow-x-auto [&_a]:underline [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-6" dangerouslySetInnerHTML={{ __html: article }} />
  </main></div>
}
