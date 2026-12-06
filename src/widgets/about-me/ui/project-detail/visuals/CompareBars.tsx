import { motion } from "framer-motion";
import cn from "@shared/lib/cn";
import type { CaseVisual } from "../../../model";
import { EASE_OUT } from "../../motion";

type CompareVisual = Extract<CaseVisual, { type: "compare" }>;

const Bar = ({
    ratio,
    delay,
    value,
    highlight,
}: {
    ratio: number;
    delay: number;
    value: string;
    highlight?: boolean;
}) => (
    <div className="flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/[0.04]">
            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 1.2, delay, ease: [...EASE_OUT] }}
                style={{ width: `${Math.max(ratio * 100, 1.5)}%` }}
                className={cn(
                    "h-full origin-left rounded-full",
                    highlight
                        ? "bg-[var(--pj-accent)] shadow-[0_0_16px_var(--pj-accent)]"
                        : "bg-white/20"
                )}
            />
        </div>
        <span
            className={cn(
                "w-20 shrink-0 text-right text-xs tabular-nums",
                highlight ? "font-bold text-white" : "text-zinc-500"
            )}
        >
            {value}
        </span>
    </div>
);

/** 개선 전(회색) → 개선 후(악센트) 막대가 순서대로 차오르는 비교 차트 */
export const CompareBars = ({ visual }: { visual: CompareVisual }) => (
    <figure className="rounded-2xl border border-white/10 bg-[#101014] p-6 md:p-8">
        <figcaption className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                {visual.caption}
            </span>
            <span className="flex items-center gap-4 text-[11px] text-zinc-500">
                <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    Before
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[var(--pj-accent)]" />
                    After
                </span>
            </span>
        </figcaption>

        <div className="flex flex-col gap-7">
            {visual.rows.map((row, i) => {
                const ratio = row.after / row.before;
                const change = Math.round((1 - ratio) * 100);
                return (
                    <div key={row.label}>
                        <div className="flex items-baseline justify-between">
                            <span className="text-sm font-semibold text-white">
                                {row.label}
                            </span>
                            <span className="text-sm font-black text-[var(--pj-accent)]">
                                -{change}%
                            </span>
                        </div>
                        <div className="mt-3 flex flex-col gap-1.5">
                            <Bar
                                ratio={1}
                                delay={0.1 + i * 0.15}
                                value={`${row.before.toLocaleString()}${row.unit}`}
                            />
                            <Bar
                                ratio={ratio}
                                delay={0.45 + i * 0.15}
                                value={`${row.after.toLocaleString()}${row.unit}`}
                                highlight
                            />
                        </div>
                    </div>
                );
            })}
        </div>

        {visual.note && (
            <p className="mt-7 text-xs leading-relaxed text-zinc-500">
                {visual.note}
            </p>
        )}
    </figure>
);
