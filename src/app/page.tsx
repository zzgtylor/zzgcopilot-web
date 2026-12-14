import { ArrowRight } from "lucide-react";
import { Brand, SiteHeader } from "@/components/home/SiteHeader";
import { Comparison } from "@/components/home/Comparison";
import {
  Tasks,
  FeaturedCourses,
  Toolbox,
  Signup,
} from "@/components/home/Sections";
import { courses } from "@/components/home/courses";
import "./home.css";

const title = "ZZGCopilot · Microsoft 365 中文实操教程";
const description = "不用东拼西凑碎片技巧。Excel、PowerPoint、Word 3 套单页长图文指南，含分步操作、公式速查与交付核对清单，打开即读、随时检索。";
const shareImage = { url: "/home-share.png", alt: "ZZGCopilot · Microsoft 365 中文实操教程", width: 1200, height: 630, type: "image/png" };

export const metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "zh_CN", siteName: "ZZGCopilot", url: "/", title, description, images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
} as const satisfies import("next").Metadata;

export default function Home() {
  return (
    <div className="office-home font-sans">
      <SiteHeader home />
      <main id="home">
        <section className="hero">
          <div className="bound herogrid">
            <div className="intro">
              <div className="overline">
                <i /> MICROSOFT 365 实操指南
              </div>
              <h1>把 Microsoft 365 <span className="inline-block">写透的</span><wbr /><span className="inline-block">中文实操教程。</span></h1>
              <p>{description}</p>
              <div className="actions">
                <a className="primary" href="#tutorials">开始阅读教程 <ArrowRight size={15} /></a>
                <a className="secondary" href="#tasks">按办公场景查找</a>
              </div>
              <div className="stats">
                <span><b>3</b> 套系统教程</span>
                <span>· <b>276</b> 分钟图文</span>
                <span>· 覆盖 Excel / PPT / Word</span>
              </div>
            </div>
            <Comparison />
          </div>
        </section>
        <FeaturedCourses />
        <Tasks />
        <Toolbox />
        <Signup />
      </main>
      <footer id="about">
        <div className="bound footgrid">
          <div>
            <Brand />
            <p>面向职场交付的 Microsoft 365 中文实操指南。</p>
          </div>
          <div>
            <strong>学习</strong>
            {courses.map((c) => (
              <a key={c.app} href={c.url}>
                {c.app} 教程
              </a>
            ))}
          </div>
          <div>
            <strong>资源</strong>
            <a href="#tools">实操工具箱</a>
            <a href="#sandbox">Copilot 指令</a>
            <a href="#claim">练习包候补</a>
          </div>
          <div>
            <strong>关于</strong>
            <a href="/about">关于本站</a>
            <a href="/privacy-policy">隐私政策</a>
            <a href="mailto:founder@zzgcopilot.com">founder@zzgcopilot.com</a>
          </div>
        </div>
        <p className="bound catalog-footnote">持续更新中 · 累计 3 套完整图文教程 · 276 分钟实操内容</p>
        <div className="bound legal">
          <span>© 2026 ZZGCopilot</span>
          <span>本站为独立中文教程站，非 Microsoft 官方网站。</span>
        </div>
      </footer>
    </div>
  );
}
