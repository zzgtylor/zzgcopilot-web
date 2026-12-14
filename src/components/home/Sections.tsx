"use client";
import { useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  FolderOpen,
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
            title="从手头的任务开始"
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
    <section className="band catalog" id="tutorials" aria-label="精选教程目录">
      <div className="bound">
        <div className="sectionhead">
          <SectionTitle label="TUTORIAL LIBRARY" title="精选教程目录" />
          <a className="quiet" href="/tutorials">查看全部教程 <ArrowRight size={15} /></a>
        </div>
        <div className="catalog-grid">
          {courses.map(c => <article key={c.url}>
            <div className="catalog-meta">{c.chapters && `${c.chapters} 章 · `}{c.time} 分钟</div>
            <h3>{c.title}</h3>
            <p>{c.summary}</p>
            <div className="catalog-bottom"><small>更新于 <time dateTime={c.date}>{c.date}</time></small>
              <a href={c.url} aria-label={`开始阅读：${c.title}`}>开始阅读 <ArrowRight size={14} /></a>
            </div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
const formula = '=SUMIF(A2:A20,"华东区",B2:B20)';
export function Toolbox() {
  const [copy, setCopy] = useState("");
  const cards = [
    ["formula", "公式一键复制", "按区域汇总销售额，替换数据即可。", Copy],
    ["checklist", "结果核对清单", "提交之前，逐项确认交付标准。", ListChecks],
    ["sandbox", "指令演练示例", "对照示例结果，练习描述自己的办公任务。", Sparkles],
    ["files", "练习文件（筹备中）", "加入候补，练习包上线后通过邮件发送。", FolderOpen],
  ] as const;
  return (
    <section className="band" id="tools">
      <div className="bound">
        <SectionTitle label="WORK TOOLKIT" title="把方法，变成工具。" />
        <div className="bento">
          {cards.map(([id, name, desc, Icon]) => (
            <article key={id} className={id === 'sandbox' ? "ai-tile" : ""}>
              <Icon size={23} />
              <h3>{name}</h3>
              <p>{desc}</p>
              {id === 'files' ? (
                <a className="tool-link" href="#claim">
                  加入练习包候补 <ArrowRight size={14} />
                </a>
              ) : id === 'checklist' ? (
                <div className="checks">
                  {["格式一致", "数值核对", "文件命名"].map((x) => (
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
                  打开演练沙盒 <ArrowRight size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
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
    <section className="band gray" id="sandbox">
      <div className="bound">
        <SectionTitle
          label="COPILOT LAB"
          title="Copilot 指令演练示例"
          desc="点击一条指令，预览对应的交付结果。"
        />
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
export function Plans() {
  return (
    <section id="resources" className="band resource-preview">
      <div className="bound">
        <h2>进阶资源 <span>· 筹备中</span></h2>
        <div className="resource-strip">
          {[
            ["模板 / Prompt 包", "¥29–¥59", "template-pack"],
            ["系统实操课", "¥199–¥399", "system-course"],
          ].map(([n, p, tier]) => (
            <article key={tier}>
              <div><h3>{n}</h3><p>预计 {p}</p></div>
              <a className="plan-notify" href={`#claim-${tier}`} aria-label={`${n}：上线通知我`}>上线通知我</a>
            </article>
          ))}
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
      <div className="bound">
        <span id="claim-template-pack" /><span id="claim-system-course" />
        <div className="overline">WAITLIST</div>
        <h2>{label}候补登记</h2>
        <p>{tier === 'practice-kit' ? '练习包仍在筹备中，上线后将通过邮件发送。' : '档位仍在筹备中，上线后邮件通知，不涉及付款。'}</p>
        <form onSubmit={async (e) => {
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
          <input required type="email" name="email" autoComplete="email" maxLength={254} placeholder="输入你的邮箱" aria-label="候补通知邮箱" disabled={pending} />
          <button disabled={pending} className="primary">{pending ? '提交中…' : '加入候补'} <ArrowRight size={16} /></button>
        </form>
        <small role="status">{status}{failed && <>。联系邮箱：<a href="mailto:founder@zzgcopilot.com">founder@zzgcopilot.com</a></>}</small>
      </div>
    </section>
  );
}
