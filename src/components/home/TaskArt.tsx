import { Sparkles, Check, WandSparkles } from "lucide-react";
export function TaskArt({ index }: { index: number }) {
  return (
    <div className={"task-art art" + index} aria-hidden="true">
      <span className="filetype">
        {[".PPTX", ".XLSX", ".DOCX", "PROMPT"][index]}
      </span>
      {index === 0 ? (
        <div className="slide-mini">
          <small>QUARTERLY REVIEW</small>
          <strong>季度工作汇报</strong>
          <i />
          <div className="slide-chart">
            {[22, 35, 48, 66].map((h) => (
              <b key={h} style={{ height: h }} />
            ))}
          </div>
        </div>
      ) : index === 1 ? (
        <div className="excel-mini">
          <strong>销售数据分析</strong>
          <div className="cells">
            {Array.from({ length: 20 }, (_, i) => (
              <i key={i}>
                {
                  [
                    "区域",
                    "Q1",
                    "Q2",
                    "Q3",
                    "华东",
                    "128",
                    "152",
                    "168",
                    "华南",
                    "96",
                    "115",
                    "124",
                    "华北",
                    "110",
                    "120",
                    "135",
                    "华中",
                    "85",
                    "92",
                    "105",
                  ][i]
                }
              </i>
            ))}
          </div>
        </div>
      ) : index === 2 ? (
        <div className="word-mini">
          <small>PROJECT REPORT</small>
          <strong>项目总结报告</strong>
          <b>一、项目概述</b>
          <i />
          <i />
          <i />
        </div>
      ) : (
        <div className="prompt-mini">
          <span>
            <Sparkles size={17} />
            Copilot
          </span>
          <div>
            <WandSparkles size={13} /> 生成汇报摘要
          </div>
          <small>
            <Check size={12} /> 指令已就绪
          </small>
        </div>
      )}
      <div className="appmark">
        {index === 3 ? <Sparkles /> : ["P", "X", "W"][index]}
      </div>
    </div>
  );
}
