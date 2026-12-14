"use client";
import { useState } from "react";
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Table2,
  Check,
  MoreHorizontal,
} from "lucide-react";
const rows = [
  ["华东区", "128,500", "108%"],
  ["华南区", "96,800", "97%"],
  ["华北区", "115,200", "104%"],
  ["华中区", "82,400", "92%"],
  ["西南区", "75,600", "95%"],
];
function Sheet({ clean }: { clean: boolean }) {
  return (
    <div className={"sheet " + (clean ? "clean" : "messy")}>
      <div className="sheet-tag">
        {clean ? <Check size={12} /> : null}
        {clean ? "AFTER" : "BEFORE"}{" "}
        <span>/ {clean ? "整理后" : "整理前"}</span>
      </div>
      <div className="table-title">
        {clean ? "区域销售汇总" : "销售数据_最终版 2"}
      </div>
      <table>
        <thead>
          <tr>
            {(clean
              ? ["区域", "销售额（元）", "达成率"]
              : ["地区", "销售额", "完成"]
            ).map((x) => (
              <th key={x}>{x}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([area, num, percent], i) => (
            <tr key={area}>
              <td>
                {clean ? area : [area, "华南", area + " ", "华 中", area][i]}
              </td>
              <td>
                {clean
                  ? num
                  : ["128500", "9.68 万", "115,200", "82400 元", "75600"][i]}
              </td>
              <td>
                {clean ? (
                  <>
                    <em style={{ width: `${parseInt(percent) / 3}px` }} />
                    {percent}
                  </>
                ) : (
                  ["1.08", "97%", "1.04", "0.92", "95%"][i]
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function Comparison() {
  const [split, setSplit] = useState(44);
  return (
    <figure className="workbook">
      <div className="window">
        <div className="windowbar">
          <div className="lights">
            <i />
            <i />
            <i />
          </div>
          <span>
            <Table2 size={14} />
            季度销售报表.xlsx
          </span>
          <MoreHorizontal size={17} />
        </div>
        <div className="comp">
          <div
            className="sheet-frame left-frame"
            style={{ width: `${split}%` }}
          >
            <Sheet clean={false} />
          </div>
          <div
            className="sheet-frame right-frame"
            style={{ width: `${100 - split}%` }}
          >
            <Sheet clean />
          </div>
          <div className="divider" style={{ left: split + "%" }}>
            <b>
              <ChevronLeft />
              <ChevronRight />
            </b>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={split}
            aria-label="拖动对比整理前后的表格"
            onChange={(e) => setSplit(Number(e.target.value))}
          />
        </div>
        <div className="sheetfoot">
          <span>
            <i /> 工作表 1
          </span>
          <small>Excel 工作簿</small>
        </div>
      </div>
      <figcaption>
        <ArrowLeftRight size={13} /> 左右拖动，查看整理前后对比
      </figcaption>
    </figure>
  );
}
