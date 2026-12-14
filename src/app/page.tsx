import { ArrowRight } from "lucide-react";
import { Brand, SiteHeader } from "@/components/home/SiteHeader";
import { Comparison } from "@/components/home/Comparison";
import {
  Tasks,
  FeaturedCourses,
  Toolbox,
  Sandbox,
  Plans,
  Signup,
} from "@/components/home/Sections";
import { courses } from "@/components/home/courses";
import "./home.css";

const title = "ZZGCopilot · Microsoft 365 中文实操教程";
const description = "从手头的办公难题入手，跟着 Excel、Word、PowerPoint 中文分步教程，完成表格汇总、文档排版和述职演示。";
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
              <h1>别再熬夜调格式。</h1>
              <p>
                跟着中文分步教程做表格、排文档、写汇报，从手头的真实任务开始。
              </p>
              <div className="actions">
                <a className="primary" href="/tutorials">
                  浏览全部教程 <ArrowRight size={15} />
                </a>
                <a className="secondary" href="#claim">加入首批通知</a>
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
        <Tasks />
        <FeaturedCourses />
        <Toolbox />
        <Sandbox />
        <Plans />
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
          </div>
        </div>
        <p className="bound catalog-footnote">持续更新中 · 最近更新：2026 年 9 月 · 累计 3 套完整图文教程</p>
        <div className="bound legal">
          <span>© 2026 ZZGCopilot</span>
          <span>本站为独立中文教程站，非 Microsoft 官方网站。</span>
        </div>
      </footer>
    </div>
  );
}
