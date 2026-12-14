import {
  Download,
  ArrowRight,
  BookOpen,
  Clock3,
  Layers3,
  PanelsTopLeft,
} from "lucide-react";
import { Comparison } from "@/components/home/Comparison";
import {
  SearchBox,
  Tasks,
  Toolbox,
  Sandbox,
  Plans,
  Signup,
} from "@/components/home/Sections";
import { courses } from "@/components/home/courses";
import "./home.css";

export const metadata = {
  title: "ZZGCopilot · Microsoft 365 中文实操教程与源文件",
  description:
    "从办公任务出发，用 Excel、Word、PowerPoint 中文分步教程、可套用的源文件与 Copilot 指令完成交付。",
};
function Brand() {
  return (
    <a className="brand" href="/" aria-label="ZZGCopilot 首页">
      <span className="brandmark">
        <PanelsTopLeft size={21} />
      </span>
      ZZGCopilot
    </a>
  );
}
export default function Home() {
  return (
    <div className="office-home font-sans">
      <header className="topbar">
        <div className="bound navrow">
          <Brand />
          <nav aria-label="主导航">
            <a className="active" href="#home">
              首页
            </a>
            <a href="#tasks">实操任务</a>
            <a href="#tutorials">全部教程</a>
            <a href="#about">关于</a>
          </nav>
          <SearchBox />
        </div>
      </header>
      <main id="home">
        <section className="hero">
          <div className="bound herogrid">
            <div className="intro">
              <div className="overline">
                <i /> MICROSOFT 365 · EXCEL · WORD · POWERPOINT
              </div>
              <h1>别再熬夜调格式。</h1>
              <p>
                中文分步教程，配可直接套用的源文件与验证过的 Copilot
                指令——从手头的办公难题入手，做完就能交差。
              </p>
              <div className="actions">
                <a className="primary" href="#claim">
                  <Download size={17} />
                  免费领练习包 + 50 条 Prompt
                </a>
                <a className="secondary" href="#tutorials">
                  浏览全部教程 <ArrowRight size={15} />
                </a>
              </div>
              <div className="stats">
                {[
                  [BookOpen, "3", "套系统教程"],
                  [Clock3, "276", "分钟图文"],
                  [Layers3, "49", "章 Excel 实战"],
                ].map(([Icon, value, label]) => {
                  const I = Icon as typeof BookOpen;
                  return (
                    <div key={String(value)}>
                      <I size={15} />
                      <span>
                        <b>{String(value)}</b> {String(label)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <Comparison />
          </div>
        </section>
        <Tasks />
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
            <a href="#claim">免费练习包</a>
          </div>
          <div>
            <strong>关于</strong>
            <a href="https://zzgcopilot.com/about">关于本站</a>
            <a href="https://zzgcopilot.com/privacy-policy">隐私政策</a>
          </div>
        </div>
        <div className="bound legal">
          <span>© 2026 ZZGCopilot</span>
          <span>本站为独立中文教程站，非 Microsoft 官方网站。</span>
        </div>
      </footer>
    </div>
  );
}
