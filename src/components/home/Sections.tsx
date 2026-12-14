"use client";
import { useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  ListChecks,
  Copy,
  Sparkles,
  ChevronRight,
  PanelRight,
} from "lucide-react";
import { TaskArt } from "./TaskArt";
import { courses } from "./courses";

export function SearchBox() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const results = courses.filter((c) =>
    c.title.toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <div
      className="searchwrap"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <Search size={15} />
      <input
        aria-label="搜索教程"
        placeholder="搜索教程…"
        type="search"
        value={q}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      />
      {open && (
        <div className="results">
          <small>{q ? "搜索结果" : "全部教程"}</small>
          {results.map((c) => (
            <a key={c.app} href={c.url}>
              {c.title}
              <ChevronRight size={14} />
            </a>
          ))}
          {!results.length && <p>没有匹配的教程，试试 Excel 或排版。</p>}
        </div>
      )}
    </div>
  );
}
function SectionTitle({
  label,
  title,
  desc,
}: {
  label: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="section-title">
      <div className="overline">
        <i />
        {label}
      </div>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}
const tasks = [
  [
    "述职 PPT",
    "把零散业绩，整理成重点清晰的述职演示。",
    "PowerPoint 教程",
    courses[1].url,
  ],
  [
    "表格自动化",
    "用公式与透视表，让重复汇总自动完成。",
    "Excel 教程",
    courses[0].url,
  ],
  [
    "长文档排版",
    "统一标题、目录和页码，交付规范文档。",
    "Word 教程",
    courses[2].url,
  ],
  [
    "Copilot 提效",
    "查看指令和示例结果，了解如何描述任务。",
    "Copilot 演练",
    "#sandbox",
  ],
];
export function Tasks() {
  return (
    <section className="band gray" id="tasks">
      <div className="bound">
        <div className="sectionhead">
          <SectionTitle
            label="TASK LIBRARY"
            title="按办公场景查找"
            desc="选一个真实场景，跟着教程做出可交付的成品。"
          />
          <a className="quiet" href="/tutorials">
            全部教程 <ArrowRight size={15} />
          </a>
        </div>
        <div className="taskgrid">
          {tasks.map(([name, desc, link, url], i) => (
            <a className={"taskcard tone" + i} href={url} key={name}>
              <TaskArt index={i} />
              <div className="taskbody">
                <h3>{name}</h3>
                <p>{desc}</p>
                <div className="cardlink">
                  <span>{link}</span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FeaturedCourses() {
  return (
    <section className="band gray" id="tutorials" aria-label="核心教程目录">
      <div className="bound">
        <SectionTitle label="TUTORIAL LIBRARY" title="核心教程目录" desc="全站教程均采用单页长图文排版，无付费墙、无弹窗，支持 Ctrl+F 随时检索。" />
        <div className="guide-list">
          {courses.map(c => <article className="guide" key={c.url}>
            <div><small>{c.chapters} 章 · {c.time} 分钟 · 单页完整阅读</small>
              <h3>{c.title}</h3><p>{c.summary}</p>
              <ul className="guide-tags">{c.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
              <a className="primary" href={c.url} aria-label={`从头开始阅读：${c.app}`}>从头开始阅读 →</a>
            </div>
            <div className="guide-index"><strong>章节节选</strong><ul>{c.contents.map(([text, anchor]) => <li key={text}><a href={`${c.url}#${anchor}`}>{text}<ArrowUpRight size={15} /></a></li>)}</ul></div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
const formula = '=SUMIF(表1[地区],"华东",表1[金额])';
export function Toolbox() {
  const [copy, setCopy] = useState("");
  const cards = [
    ["formula", "按区域汇总金额", "用表名和列名引用数据，新增行也会纳入计算。", Copy, "节选自 Excel 教程"],
    ["checklist", "定稿前检查清单", "另存定稿版前，逐项确认文档已清理。", ListChecks, "节选自 Word 教程"],
    ["sandbox", "逐页修改演示文稿", "先审阅提纲，再一次处理一页或一组相邻页面。", Sparkles, "节选自 PowerPoint 教程"],
  ] as const;
  return (
    <section className="band" id="tools">
      <div className="bound">
        <SectionTitle label="INSIDE THE GUIDES" title="教程里不仅讲原理，还配有现成参考" />
        <div className="bento excerpts">
          {cards.map(([id, name, desc, Icon, source]) => (
            <article key={id} className={id === 'sandbox' ? "ai-tile" : ""}>
              <small className="excerpt-source"><Icon size={16} />{source}</small>
              <h3>{name}</h3>
              <p>{desc}</p>
              {id === 'checklist' ? (
                <div className="checks">
                  {["修订清零", "批注清零", "域已更新"].map((x) => (
                    <label key={x}>
                      <input type="checkbox" /> {x}
                    </label>
                  ))}
                </div>
              ) : id === 'formula' ? (
                <button
                  className="formula"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(formula);
                      setCopy("已复制");
                    } catch {
                      setCopy("请选中公式手动复制");
                    }
                  }}
                >
                  <code>{formula}</code>
                  <Copy size={14} />
                  <span role="status">{copy}</span>
                </button>
              ) : (
                <a className="tool-link" href="#sandbox">
                  查看指令示例 →
                </a>
              )}
            </article>
          ))}
        </div>
        <Sandbox />
      </div>
    </section>
  );
}
const prompts = [
  "把这张表做成透视汇总",
  "给这份文档加自动目录",
  "把这页 PPT 改成述职风格",
];
export function Sandbox() {
  const [sel, set] = useState(0);
  return (
    <section id="sandbox" aria-label="Copilot 指令示例">
      <div>
        <div className="lab">
          <span className="lab-badge">静态示例</span>
          <aside>
            <b>
              <Sparkles size={19} /> Copilot 侧边栏
            </b>
            {prompts.map((p, i) => (
              <button key={p} aria-pressed={i === sel} onClick={() => set(i)}>
                {p}
                <ChevronRight size={15} />
              </button>
            ))}
          </aside>
          <div className={"output tone" + [1, 2, 0][sel]} aria-live="polite">
            <small>
              <PanelRight size={14} /> 结果预览 /{" "}
              {["Excel", "Word", "PowerPoint"][sel]}
            </small>
            <h3>
              {
                [
                  "各区域销售额汇总",
                  "项目总结报告 · 目录",
                  "季度述职｜工作成果",
                ][sel]
              }
            </h3>
            {(sel === 0
              ? [
                  ["行标签", "销售额（元）"],
                  ["华东区", "128,500"],
                  ["华南区", "96,800"],
                  ["总计", "225,300"],
                ]
              : sel === 1
                ? [
                    ["一、项目概述", "01"],
                    ["二、实施过程", "03"],
                    ["三、成果与复盘", "08"],
                  ]
                : [
                    ["工作目标", "缩短月度报表交付周期"],
                    ["关键行动", "统一数据口径，复用汇报模板"],
                    ["下季重点", "把手动核对固化为检查清单"],
                  ]
            ).map(([a, b]) => (
              <div key={a}>
                <span>{a}</span>
                <b>{b}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Signup() {
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash, () => '');
  const tier = hash === '#claim-template-pack' ? 'template-pack' : hash === '#claim-system-course' ? 'system-course' : 'practice-kit';
  return <WaitlistForm key={tier} tier={tier} />;
}
function subscribeHash(update: () => void) {
  window.addEventListener('hashchange', update);
  return () => window.removeEventListener('hashchange', update);
}
function WaitlistForm({ tier }: { tier: string }) {
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const label = tier === 'template-pack' ? '模板 / Prompt 包' : tier === 'system-course' ? '系统实操课' : '免费练习包';
  return (
    <section id="claim" className="band gray claim">
      <div className="bound notice-row">
        <div><span id="claim-template-pack" /><span id="claim-system-course" />
          <h2>{tier === 'practice-kit' ? '上线通知与首批练习包登记' : `${label}上线通知登记`}</h2>
          <p>配套练习文件与进阶模板正在整理中，留个邮箱，上线后发你。</p>
        </div>
        <div><form onSubmit={async (e) => {
          e.preventDefault();
          if (pending) return;
          const form = e.currentTarget;
          const email = new FormData(form).get('email');
          setPending(true); setFailed(false); setStatus('正在提交…');
          try {
            const res = await fetch('/api/waitlist', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({email, tier, source: 'homepage'}) });
            const result = await res.json();
            if (!res.ok || !result || typeof result !== 'object' || !('ok' in result) || result.ok !== true) throw new Error(res.status === 503 ? '候补登记暂未开放' : res.status === 400 ? '请检查邮箱和登记信息' : '暂时无法确认登记，请稍后重试');
            form.reset(); setStatus(`已收到你的${label}候补登记，上线后会发邮件通知你。`);
          } catch (err) {
            setFailed(true); setStatus(err instanceof Error && ['候补登记暂未开放','请检查邮箱和登记信息'].includes(err.message) ? err.message : '暂时无法确认登记，请稍后重试');
          } finally { setPending(false); }
        }}>
          <input required type="email" name="email" autoComplete="email" maxLength={254} placeholder="输入你的邮箱" aria-label="候补通知邮箱" aria-describedby="email-purpose" disabled={pending} />
          <button disabled={pending} className="primary">{pending ? '提交中…' : '加入候补'} <ArrowRight size={16} /></button>
        </form>
        <small id="email-purpose">仅用于上线通知，不发垃圾邮件。</small>
        <small role="status">{status}{failed && <>。联系邮箱：<a href="mailto:founder@zzgcopilot.com">founder@zzgcopilot.com</a></>}</small></div>
      </div>
    </section>
  );
}
