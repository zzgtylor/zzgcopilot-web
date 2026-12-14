import { PanelsTopLeft, Search } from 'lucide-react'

export function Brand() {
  return <a className="brand" href="/" aria-label="ZZGCopilot 首页"><span className="brandmark"><PanelsTopLeft size={21} /></span>ZZGCopilot</a>
}

export function SiteHeader({ home = false }: { home?: boolean }) {
  const root = home ? '' : '/'
  return <header className="topbar"><div className="bound navrow"><Brand /><nav aria-label="主导航">
    <a className={home ? 'active' : undefined} href={`${root}#home`}>首页</a>
    <a href={`${root}#tasks`}>实操任务</a>
    <a className={home ? undefined : 'active'} href="/tutorials">全部教程</a>
    <a href={`${root}#about`}>关于</a>
    <a className="catalog-search" href="/tutorials?focus=search" aria-label="搜索教程"><Search aria-hidden="true" size={18} /></a>
  </nav></div></header>
}
