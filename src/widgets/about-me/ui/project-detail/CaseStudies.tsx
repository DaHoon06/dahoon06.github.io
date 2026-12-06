import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import {
    motion,
    useInView,
    useScroll,
    useSpring,
    type MotionValue,
} from "framer-motion";
import { Check } from "lucide-react";
import cn from "@shared/lib/cn";
import type { ProjectCase } from "../../model";
import { Emphasis } from "../Emphasis";
import { Eyebrow, SplitLayout } from "../layout";
import { EASE_OUT, Reveal } from "../motion";
import { CaseVisualView } from "./visuals";

const pad = (n: number) => String(n).padStart(2, "0");

export const caseAnchor = (index: number) => `case-${index + 1}`;

const BlockLabel = ({ children }: { children: ReactNode }) => (
    <p className="mb-5 flex items-center gap-3 text-xs text-zinc-500">
        <span className="h-px w-6 bg-white/40" />
        {children}
    </p>
);

/** 좌측 목차 한 줄 — 현재 읽는 케이스는 밝아지고 진행 바가 차오른다 */
const CaseIndexItem = ({
    item,
    index,
    active,
    progress,
}: {
    item: ProjectCase;
    index: number;
    active: boolean;
    progress: MotionValue<number>;
}) => (
    <li>
        <a
            href={`#${caseAnchor(index)}`}
            className={cn(
                "group block border-t border-white/10 py-4 transition-colors",
                active ? "text-white" : "text-zinc-500 hover:text-zinc-300"
            )}
        >
            <span className="flex gap-3 text-sm leading-snug">
                <span className="tabular-nums">{pad(index + 1)}</span>
                <span>{item.title}</span>
            </span>
            <span className="mt-3 block h-px overflow-hidden bg-white/10">
                <motion.span
                    style={{ scaleX: progress }}
                    className="block h-full origin-left bg-white"
                />
            </span>
        </a>
    </li>
);

/**
 * 케이스 하나 — 번호·제목·리드 → Problem → Solution → 설계 원칙 → 시각화 → Result.
 * 화면 중앙을 지나는 동안 활성 케이스로 보고, 읽은 정도를 진행률로 올린다.
 */
const CaseChapter = ({
    item,
    index,
    onActive,
    onProgress,
}: {
    item: ProjectCase;
    index: number;
    onActive: (index: number) => void;
    onProgress: (index: number, value: MotionValue<number>) => void;
}) => {
    const ref = useRef<HTMLElement>(null);
    const inCenter = useInView(ref, { margin: "-45% 0px -45% 0px" });
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.6", "end 0.6"],
    });
    const progress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 28,
    });

    useEffect(() => {
        if (inCenter) onActive(index);
    }, [inCenter, index, onActive]);

    useEffect(() => {
        onProgress(index, progress);
    }, [index, progress, onProgress]);

    return (
        <article
            ref={ref}
            id={caseAnchor(index)}
            className="scroll-mt-24 border-t border-white/10 pt-10 pb-16 first:border-t-0 first:pt-0 md:pb-24"
        >
            <Reveal>
                <span className="block text-6xl font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.2px_rgba(255,255,255,0.55)] md:text-7xl">
                    {pad(index + 1)}
                </span>
                <h3 className="mt-5 text-2xl font-bold leading-snug tracking-tight text-white md:text-3xl">
                    {item.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-zinc-400 md:text-base">
                    {item.lead}
                </p>
            </Reveal>

            <div className="mt-12 flex flex-col gap-12">
                {item.problem && (
                    <Reveal>
                        <BlockLabel>문제</BlockLabel>
                        <p className="border-l border-white/30 pl-5 text-[15px] leading-relaxed text-zinc-300 md:text-base md:leading-relaxed">
                            {item.problem}
                        </p>
                    </Reveal>
                )}

                <div>
                    <Reveal y={16}>
                        <BlockLabel>해결</BlockLabel>
                    </Reveal>
                    <ol>
                        {item.solutions.map((solution, i) => (
                            <motion.li
                                key={solution.label}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-8% 0px" }}
                                transition={{
                                    duration: 0.7,
                                    ease: [...EASE_OUT],
                                }}
                                className="group grid grid-cols-[2rem_1fr] border-b border-white/[0.06] py-5 last:border-b-0"
                            >
                                <span className="pt-0.5 text-xs tabular-nums text-zinc-600 transition-colors group-hover:text-white">
                                    {pad(i + 1)}
                                </span>
                                <div>
                                    <p className="font-semibold text-white transition-transform duration-300 group-hover:translate-x-1">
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
                        <div className="border border-white/15 bg-white/[0.03] p-6 md:p-8">
                            <Eyebrow>{item.principle.title}</Eyebrow>
                            <p className="mt-3 text-base leading-relaxed text-zinc-200 md:text-lg md:leading-relaxed">
                                <Emphasis text={item.principle.text} />
                            </p>
                        </div>
                    </Reveal>
                )}

                {item.visuals?.map((visual, i) => (
                    <Reveal key={`${visual.type}-${i}`} y={32}>
                        <CaseVisualView visual={visual} />
                    </Reveal>
                ))}

                <div>
                    <Reveal y={16}>
                        <BlockLabel>결과</BlockLabel>
                    </Reveal>
                    <ul className="flex flex-col gap-3">
                        {item.results.map((result, i) => (
                            <motion.li
                                key={result}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-8% 0px" }}
                                transition={{
                                    duration: 0.7,
                                    delay: i * 0.1,
                                    ease: [...EASE_OUT],
                                }}
                                className="flex gap-4 border border-white/10 p-5 text-[15px] leading-relaxed text-zinc-200"
                            >
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-000 text-black">
                                    <Check size={12} strokeWidth={3} />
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

/**
 * Problem Solving 블록.
 * 좌측 sticky 목차가 지금 읽는 케이스를 따라 밝아지고, 케이스별 진행 바가 스크롤만큼 찬다.
 */
export const CaseStudies = ({
    eyebrow,
    cases,
}: {
    eyebrow: string;
    cases: ProjectCase[];
}) => {
    const [active, setActive] = useState(0);
    const [progresses, setProgresses] = useState<
        Record<number, MotionValue<number>>
    >({});

    // 각 케이스가 자기 진행률 MotionValue를 한 번 등록하면 목차가 같은 값을 구독한다
    const registerProgress = useCallback(
        (index: number, value: MotionValue<number>) =>
            setProgresses((prev) =>
                prev[index] === value ? prev : { ...prev, [index]: value }
            ),
        []
    );

    return (
        <section className="border-t border-white/10 py-16 md:py-24">
            <SplitLayout
                aside={
                    <Reveal>
                        <Eyebrow>{eyebrow}</Eyebrow>
                        <h2 className="mt-3 text-2xl font-bold tracking-tight text-white md:text-3xl">
                            Problem Solving
                        </h2>
                        <ol className="mt-8 hidden md:block">
                            {cases.map((item, i) => {
                                const progress = progresses[i];
                                return progress ? (
                                    <CaseIndexItem
                                        key={item.title}
                                        item={item}
                                        index={i}
                                        active={active === i}
                                        progress={progress}
                                    />
                                ) : null;
                            })}
                        </ol>
                    </Reveal>
                }
            >
                {cases.map((item, i) => (
                    <CaseChapter
                        key={item.title}
                        item={item}
                        index={i}
                        onActive={setActive}
                        onProgress={registerProgress}
                    />
                ))}
            </SplitLayout>
        </section>
    );
};
