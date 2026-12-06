import { useEffect, useRef } from "react";
import {
    animate,
    motion,
    useInView,
    useMotionValue,
    useReducedMotion,
    useTransform,
} from "framer-motion";
import cn from "@shared/lib/cn";
import type { CaseVisual } from "../../../model";

type CacheTimelineVisual = Extract<CaseVisual, { type: "cache-timeline" }>;

/** 한 시간 안에서 차트가 갱신되는 구간(:30~:40)만 캐시가 짧아진다 */
const SEGMENTS = [
    { from: 0, to: 30, label: "다음 :30까지 캐시", hot: false },
    { from: 30, to: 40, label: "갱신 구간", hot: true },
    { from: 40, to: 60, label: "다음 :30까지 캐시", hot: false },
];

const TICKS = [0, 10, 20, 30, 40, 50, 60];

const isRefreshWindow = (minute: number) => minute >= 30 && minute < 40;

/**
 * 시각에 따라 revalidate 값이 바뀌는 캐시 정책을 시계 바늘처럼 보여 주는 타임라인.
 * 바늘이 한 시간을 계속 훑고, 갱신 구간에 들어서면 판독값이 짧은 캐시로 바뀐다.
 */
export const CacheTimeline = ({ visual }: { visual: CacheTimelineVisual }) => {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { margin: "-10% 0px" });
    const reduceMotion = useReducedMotion();

    const minute = useMotionValue(12);
    const needleLeft = useTransform(minute, (m) => `${(m / 60) * 100}%`);
    const clock = useTransform(
        minute,
        (m) => `:${String(Math.floor(m) % 60).padStart(2, "0")}`
    );
    const readout = useTransform(minute, (m): string =>
        isRefreshWindow(m) ? "revalidate 5~10s" : "revalidate → next :30"
    );

    useEffect(() => {
        if (!inView || reduceMotion) return;
        const controls = animate(minute, [0, 60], {
            duration: 12,
            ease: "linear",
            repeat: Infinity,
        });
        return () => controls.stop();
    }, [inView, reduceMotion, minute]);

    return (
        <figure
            ref={ref}
            className="rounded-2xl border border-white/10 bg-[#101014] p-6 md:p-8"
        >
            <figcaption className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-zinc-400">
                    {visual.caption}
                </span>
                <motion.span className="rounded-full border border-[var(--pj-accent)]/40 bg-[var(--pj-accent)]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[var(--pj-accent)]">
                    {readout}
                </motion.span>
            </figcaption>

            <div className="relative mt-12">
                {/* 바늘 */}
                <motion.div
                    aria-hidden
                    style={{ left: needleLeft }}
                    className="absolute -top-9 bottom-[-10px] z-10 flex -translate-x-1/2 flex-col items-center"
                >
                    <motion.span className="rounded-md bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-black">
                        {clock}
                    </motion.span>
                    <span className="mt-1 w-px flex-1 bg-white" />
                </motion.div>

                {/* 구간 트랙 */}
                <div className="flex h-14 overflow-hidden rounded-xl border border-white/10">
                    {SEGMENTS.map((segment) => (
                        <div
                            key={segment.from}
                            style={{
                                width: `${((segment.to - segment.from) / 60) * 100}%`,
                            }}
                            className={cn(
                                "relative flex items-center justify-center border-r border-white/10 px-1 text-center last:border-r-0",
                                segment.hot
                                    ? "bg-[var(--pj-accent)]/25"
                                    : "bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.04)_0_8px,transparent_8px_16px)]"
                            )}
                        >
                            {segment.hot && (
                                <span
                                    aria-hidden
                                    className="absolute inset-0 animate-pulse bg-[var(--pj-accent)]/20"
                                />
                            )}
                            <span
                                className={cn(
                                    "relative text-[10px] font-semibold leading-tight md:text-xs",
                                    segment.hot ? "text-white" : "text-zinc-500"
                                )}
                            >
                                {segment.label}
                            </span>
                        </div>
                    ))}
                </div>

                {/* 눈금 */}
                <div className="relative mt-3 h-4">
                    {TICKS.map((tick) => (
                        <span
                            key={tick}
                            style={{ left: `${(tick / 60) * 100}%` }}
                            className="absolute -translate-x-1/2 font-mono text-[10px] text-zinc-600"
                        >
                            :{String(tick).padStart(2, "0")}
                        </span>
                    ))}
                </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[11px] text-zinc-500">
                    데이터별 캐시 수명
                </span>
                {visual.chips.map((chip) => (
                    <span
                        key={chip}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300"
                    >
                        {chip}
                    </span>
                ))}
            </div>
        </figure>
    );
};
