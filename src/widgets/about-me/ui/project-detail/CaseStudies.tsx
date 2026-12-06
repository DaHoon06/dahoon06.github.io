import { ReactNode, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaCheck } from "react-icons/fa6";
import type { ProjectCase } from "../../model";
import { Emphasis } from "../Emphasis";
import { EASE_OUT, Reveal, SectionHeading } from "../motion";
import { CaseVisualView } from "./visuals";

const pad = (n: number) => String(n).padStart(2, "0");

const BlockLabel = ({ children }: { children: ReactNode }) => (
    <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-zinc-500">
        <span className="h-px w-6 bg-[var(--pj-accent)]" />
        {children}
    </p>
);

/**
 * 케이스 하나 — 좌측은 스티키 챕터 헤더(번호·제목·진행 바),
 * 우측은 Problem → Solution → Visual → Result 순으로 스크롤하며 읽힌다.
 */
const CaseChapter = ({ item, index }: { item: ProjectCase; index: number }) => {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.65", "end 0.65"],
    });
    const progress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 28,
    });

    return (
        <article
            ref={ref}
            className="grid grid-cols-1 gap-10 border-t border-white/10 py-16 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:py-24"
        >
            <div className="md:sticky md:top-24 md:self-start">
                <Reveal>
                    <span className="block text-[5.5rem] font-black leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_var(--pj-accent)] md:text-[8.5rem]">
                        {pad(index + 1)}
                    </span>
                    <h3 className="mt-5 text-2xl font-black leading-tight tracking-tight text-white md:text-[2.1rem]">
                        {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-base">
                        {item.lead}
                    </p>
                </Reveal>
                <div className="mt-8 hidden h-[3px] overflow-hidden rounded-full bg-white/10 md:block">
                    <motion.div
                        style={{ scaleX: progress }}
                        className="h-full origin-left bg-[var(--pj-accent)]"
                    />
                </div>
            </div>

            <div className="flex min-w-0 flex-col gap-14">
                {item.problem && (
                    <Reveal>
                        <BlockLabel>Problem</BlockLabel>
                        <p className="border-l-2 border-[var(--pj-accent)] pl-5 text-base leading-relaxed text-zinc-300 md:text-lg md:leading-relaxed">
                            {item.problem}
                        </p>
                    </Reveal>
                )}

                <div>
                    <Reveal y={20}>
                        <BlockLabel>Solution</BlockLabel>
                    </Reveal>
                    <ol>
                        {item.solutions.map((solution, i) => (
                            <motion.li
                                key={solution.label}
                                initial={{ opacity: 0, y: 28 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-8% 0px" }}
                                transition={{
                                    duration: 0.7,
                                    delay: 0.05,
                                    ease: [...EASE_OUT],
                                }}
                                className="group relative grid grid-cols-[2.25rem_1fr] border-b border-white/[0.06] py-5 last:border-b-0"
                            >
                                <span className="pt-0.5 text-xs font-bold tabular-nums text-zinc-600 transition-colors group-hover:text-[var(--pj-accent)]">
                                    {pad(i + 1)}
                                </span>
                                <div>
                                    <p className="font-bold text-white transition-transform duration-300 group-hover:translate-x-1">
                                        {solution.label}
                                    </p>
                                    <p className="mt-2 text-sm leading-relaxed text-zinc-400 md:text-[15px] md:leading-relaxed">
                                        <Emphasis text={solution.text} />
                                    </p>
                                </div>
                            </motion.li>
                        ))}
                    </ol>
                </div>

                {item.principle && (
                    <Reveal>
                        <div className="relative overflow-hidden rounded-2xl border border-[var(--pj-accent)]/30 bg-[var(--pj-accent)]/[0.06] p-6 md:p-8">
                            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--pj-accent)]">
                                {item.principle.title}
                            </p>
                            <p className="mt-3 text-base leading-relaxed text-zinc-200 md:text-lg md:leading-relaxed">
                                <Emphasis text={item.principle.text} />
                            </p>
                        </div>
                    </Reveal>
                )}

                {item.visuals?.map((visual, i) => (
                    <Reveal key={`${visual.type}-${i}`} y={36}>
                        <CaseVisualView visual={visual} />
                    </Reveal>
                ))}

                <div>
                    <Reveal y={20}>
                        <BlockLabel>Result</BlockLabel>
                    </Reveal>
                    <ul className="flex flex-col gap-3">
                        {item.results.map((result, i) => (
                            <motion.li
                                key={result}
                                initial={{ opacity: 0, x: 24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-8% 0px" }}
                                transition={{
                                    duration: 0.7,
                                    delay: i * 0.1,
                                    ease: [...EASE_OUT],
                                }}
                                className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-zinc-200 md:text-base md:leading-relaxed"
                            >
                                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--pj-accent)] text-[#08080b]">
                                    <FaCheck size={11} />
                                </span>
                                <span>
                                    <Emphasis text={result} />
                                </span>
                            </motion.li>
                        ))}
                    </ul>
                    {item.note && (
                        <p className="mt-4 text-xs leading-relaxed text-zinc-500">
                            ※ {item.note}
                        </p>
                    )}
                </div>
            </div>
        </article>
    );
};

export const CaseStudies = ({ cases }: { cases: ProjectCase[] }) => (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-24 md:px-10 md:py-32">
        <SectionHeading
            index="03"
            title="Case Studies"
            sub="무엇이 문제였고, 어떻게 풀었고, 무엇이 남았는지."
        />
        {cases.map((item, i) => (
            <CaseChapter key={item.title} item={item} index={i} />
        ))}
    </section>
);
