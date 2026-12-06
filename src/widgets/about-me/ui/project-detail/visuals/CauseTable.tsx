import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import type { CaseVisual } from "../../../model";
import { EASE_OUT } from "../../motion";

type TableVisual = Extract<CaseVisual, { type: "table" }>;

/** 원인 → 발견 → 처리 표. 행이 왼쪽에서 하나씩 밀려 들어온다 (모바일은 카드형) */
export const CauseTable = ({ visual }: { visual: TableVisual }) => {
    const [first, second, third] = visual.columns;

    return (
        <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#101014]">
            <figcaption className="px-6 pt-6 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500 md:px-8">
                {visual.caption}
            </figcaption>

            <div className="mt-5 hidden grid-cols-[140px_1fr_1fr] gap-6 border-b border-white/10 px-8 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-600 md:grid">
                <span>{first}</span>
                <span>{second}</span>
                <span>{third}</span>
            </div>

            {visual.rows.map((row, i) => (
                <motion.div
                    key={row[0]}
                    initial={{ opacity: 0, x: -28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{
                        delay: i * 0.12,
                        duration: 0.7,
                        ease: [...EASE_OUT],
                    }}
                    className="grid gap-2 border-b border-white/[0.06] px-6 py-5 transition-colors last:border-b-0 hover:bg-white/[0.025] md:grid-cols-[140px_1fr_1fr] md:gap-6 md:px-8"
                >
                    <span className="text-sm font-bold text-[var(--pj-accent)]">
                        {row[0]}
                    </span>
                    <span className="text-sm leading-relaxed text-zinc-400">
                        {row[1]}
                    </span>
                    <span className="flex gap-2 text-sm leading-relaxed text-zinc-100">
                        <FaArrowRight
                            size={10}
                            className="mt-[0.45em] shrink-0 text-[var(--pj-accent)]"
                        />
                        {row[2]}
                    </span>
                </motion.div>
            ))}
        </figure>
    );
};
