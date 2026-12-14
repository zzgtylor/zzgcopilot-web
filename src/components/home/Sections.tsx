"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  FolderOpen,
  ListChecks,
  Copy,
  Bookmark,
  Languages,
  Sparkles,
  Download,
  Check,
  ChevronRight,
  PanelRight,
  LockKeyhole,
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
    "套用验证过的指令，让 AI 帮你起草初稿。",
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
          <a className="quiet" href="#tutorials">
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
                  <span>
                    <i />
                    {link}
                  </span>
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
const formula = '=SUMIF(A2:A20,"华东区",B2:B20)';
export function Toolbox() {
  const [copy, setCopy] = useState("");
  const [progress, setProgress] = useState<boolean[]>([false, false, false]);
  const [note, setNote] = useState("");
  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem("zzg-course-checks") || "null");
      if (Array.isArray(p) && p.length === 3)
        setProgress(p.map((x) => x === true));
    } catch {}
  }, []);
  const cards = [
    ["源文件库", "直接套用可编辑的办公文件。", FolderOpen],
    ["结果核对清单", "提交之前，逐项确认交付标准。", ListChecks],
    ["公式一键复制", "按区域汇总销售额，替换数据即可。", Copy],
    ["学习进度本机保存", "勾选学完的教程，在这台设备继续。", Bookmark],
    ["双语表达", "为英文邮件与跨语言汇报准备表达范例。", Languages],
    ["Copilot 指令库", "先看示例结果，再把指令带回工作。", Sparkles],
  ] as const;
  return (
    <section className="band" id="tools">
      <div className="bound">
        <SectionTitle label="WORK TOOLKIT" title="把方法，变成工具。" />
        <div className="bento">
          {cards.map(([name, desc, Icon], i) => (
            <article key={name} className={i === 5 ? "ai-tile" : ""}>
              <Icon size={23} />
              <h3>{name}</h3>
              <p>{desc}</p>
              {i === 0 ? (
                <a className="tool-link" href="#claim">
                  .pptx　.xlsx　.docx <Download size={14} />
                </a>
              ) : i === 1 ? (
                <div className="checks">
                  {["格式一致", "数值核对", "文件命名"].map((x) => (
                    <label key={x}>
                      <input type="checkbox" /> {x}
                    </label>
                  ))}
                </div>
              ) : i === 2 ? (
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
              ) : i === 3 ? (
                <>
                  <div className="checks">
                    {courses.map((c, n) => (
                      <label key={c.app}>
                        <input
                          type="checkbox"
                          checked={progress[n]}
                          onChange={() => {
                            const p = progress.map((v, j) =>
                              j === n ? !v : v,
                            );
                            setProgress(p);
                            try {
                              localStorage.setItem(
                                "zzg-course-checks",
                                JSON.stringify(p),
                              );
                            } catch {
                              setNote("浏览器未允许保存");
                            }
                          }}
                        />{" "}
                        {c.app}
                      </label>
                    ))}
                  </div>
                  <small role="status">{note}</small>
                </>
              ) : i === 4 ? (
                <small className="tag">规划中</small>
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
          title="先试一条 Copilot 指令"
          desc="点击指令，预览对应的交付结果。以下为模拟演练，不调用实时 AI。"
        />
        <div className="lab">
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
    <section id="tutorials" className="band">
      <div className="bound">
        <SectionTitle label="LEARNING PATH" title="选择适合你的学习方式" />
        <div className="plans">
          <article>
            <small>自助学习</small>
            <h3>免费教程库</h3>
            <strong>¥0</strong>
            <div className="course-list">
              {courses.map((c) => (
                <a href={c.url} key={c.app}>
                  <b>{c.title} ↗</b>
                  <small>
                    {c.date} · {c.time} 分钟
                  </small>
                </a>
              ))}
            </div>
          </article>
          {[
            [
              "模板 / Prompt 包",
              "¥29–¥59",
              "拿来即用的办公模板与按场景整理的指令。",
            ],
            [
              "系统课 + 源文件库",
              "¥199–¥399",
              "跟着完整项目学习，获得配套的可编辑源文件。",
            ],
          ].map(([n, p, d]) => (
            <article key={n}>
              <small>筹备中</small>
              <h3>{n}</h3>
              <strong>{p}</strong>
              <p>{d}</p>
              <button disabled>
                <LockKeyhole size={15} /> 筹备中，暂未开放
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Signup() {
  const [done, set] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  return (
    <section id="claim" className="band gray claim">
      <div className="bound">
        <div className="overline">FREE PRACTICE KIT</div>
        <h2>免费领练习包 + 50 条 Prompt</h2>
        <p>3 套教程 · 276 分钟 · 持续更新</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            set(true);
          }}
        >
          <input
            ref={input}
            required
            type="email"
            placeholder="输入你的邮箱"
            aria-label="领取邮箱"
            onChange={() => set(false)}
          />
          <button className="primary">
            免费领取 <ArrowRight size={16} />
          </button>
        </form>
        <small role="status">
          {done
            ? "演示完成：邮箱未保存，未发送邮件。"
            : "前端演示，不收集邮箱或发送邮件。"}
        </small>
      </div>
    </section>
  );
}
