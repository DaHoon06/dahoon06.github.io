import { useEffect, useRef, useState } from "react";
import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
} from "framer-motion";
import type { ProjectExtra } from "../../model";
import { Container, Eyebrow } from "../layout";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * 세로 스크롤을 가로 이동으로 바꿔 카드를 넘기는 핀(pin) 섹션.
 * 섹션 높이 = 화면 높이 + 가로로 넘겨야 할 거리 → 스크롤한 만큼 정확히 옆으로 흐른다.
 */
export const ExtraWorks = ({
    eyebrow,
    extras,
}: {
    eyebrow: string;
    extras: ProjectExtra[];
}) => {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [distance, setDistance] = useState(0);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const measure = () => {
            const track = trackRef.current;
            if (!track) return;
            setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
        };
        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, []);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });
    const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
    const pinned = !reduceMotion && distance > 0;

    return (
        <section
            ref={sectionRef}
            className="relative"
            style={
                pinned ? { height: `calc(100vh + ${distance}px)` } : undefined
            }
        >
            <div
                className={
                    pinned
                        ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden"
                        : "overflow-x-auto py-24"
                }
            >
                <Container className="mb-10 md:mb-14">
                    <Eyebrow>{eyebrow}</Eyebrow>
                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-white md:text-3xl">
                        More Works
                    </h2>
                    <p className="mt-4 text-[15px] text-zinc-400">
                        그 외에도 직접 설계하고 구현한 것들입니다.
                    </p>
                </Container>

                <motion.div
                    ref={trackRef}
                    style={pinned ? { x } : undefined}
                    className="flex w-max gap-4 px-6 md:gap-6 md:px-[max(2rem,calc((100vw_-_1100px)/2_+_2rem))]"
                >
                    {extras.map((extra, i) => (
                        <article
                            key={extra.title}
                            className="group relative flex h-[min(52vh,420px)] min-h-[320px] w-[82vw] flex-col justify-between overflow-hidden border border-white/10 bg-[#1b1b1b] p-7 md:w-[440px] md:p-10"
                        >
                            {/* 호버 시 아래에서 차오르는 악센트 */}
                            <span
                                aria-hidden
                                className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-white/[0.08] to-transparent transition-[height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:h-full"
                            />
                            <span className="relative text-6xl font-bold leading-none text-transparent [-webkit-text-stroke:1.2px_rgba(255,255,255,0.35)] transition-colors duration-500 group-hover:[-webkit-text-stroke-color:white] md:text-7xl">
                                {pad(i + 1)}
                            </span>
                            <div className="relative">
                                <h3 className="text-xl font-bold leading-snug text-white md:text-2xl">
                                    {extra.title}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                                    {extra.desc}
                                </p>
                                <div className="mt-5 flex flex-wrap gap-1.5">
                                    {extra.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="border border-white/15 px-2.5 py-0.5 text-[11px] text-zinc-300"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
