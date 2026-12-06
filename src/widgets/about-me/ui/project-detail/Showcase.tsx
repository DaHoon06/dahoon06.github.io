import { useRef } from "react";
import Image from "next/image";
import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
} from "framer-motion";
import { Lock } from "lucide-react";
import type { Project, ProjectScreen } from "../../model";
import { Container } from "../layout";
import { displayName, hostOf } from "../../lib/project-labels";

/** 브라우저 프레임 뷰포트 비율 (16:10) */
const FRAME_RATIO = 10 / 16;

/**
 * 실서비스 스크린 쇼케이스.
 * 진입하며 눕혀 있던 브라우저가 세워지고(3D 틸트), 이후 스크롤에 맞춰
 * 프레임 안의 긴 스크린샷이 실제 페이지처럼 스크롤된다. 폰 목업은 반대로 떠오른다.
 */
export const Showcase = ({
    project,
    screens,
}: {
    project: Project;
    screens: { desktop: ProjectScreen; mobile: ProjectScreen };
}) => {
    const ref = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const { desktop, mobile } = screens;
    const host = hostOf(project.link);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    // 스크린샷이 프레임보다 길게 남는 만큼만 팬한다
    const panPercent = Math.max(
        0,
        (1 - FRAME_RATIO / (desktop.height / desktop.width)) * 100
    );

    const rotateX = useTransform(scrollYProgress, [0, 0.38], [22, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.38], [0.86, 1]);
    const screenY = useTransform(
        scrollYProgress,
        [0.32, 0.82],
        ["0%", `-${panPercent}%`]
    );
    const phoneY = useTransform(scrollYProgress, [0, 1], [160, -120]);
    const phoneRotate = useTransform(scrollYProgress, [0, 1], [8, -4]);
    const backdropX = useTransform(scrollYProgress, [0, 1], ["5%", "-35%"]);

    return (
        <section ref={ref} className="relative py-20 md:py-32">
            {/* 배경 대형 아웃라인 타이포 */}
            <motion.div
                aria-hidden
                style={reduceMotion ? undefined : { x: backdropX }}
                className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-[22vw] font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.06)]"
            >
                {Array.from({ length: 3 }, () => displayName(project)).join(
                    " · "
                )}
            </motion.div>

            <Container className="relative [perspective:1600px]">
                <motion.div
                    style={reduceMotion ? undefined : { rotateX, scale }}
                    className="relative origin-bottom will-change-transform"
                >
                    {/* 브라우저 */}
                    <div className="overflow-hidden rounded-lg border border-white/10 bg-[#1e1e1e] shadow-[0_40px_120px_rgba(0,0,0,0.6)]">
                        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5 md:gap-2 md:px-4 md:py-3">
                            <span className="h-2 w-2 rounded-full bg-white/25 md:h-2.5 md:w-2.5" />
                            <span className="h-2 w-2 rounded-full bg-white/25 md:h-2.5 md:w-2.5" />
                            <span className="h-2 w-2 rounded-full bg-white/25 md:h-2.5 md:w-2.5" />
                            <div className="mx-auto flex items-center gap-2 rounded bg-white/[0.06] px-4 py-1 text-[10px] text-zinc-400 md:px-6 md:text-xs">
                                <Lock size={10} />
                                {host}
                            </div>
                            <span className="w-8 md:w-12" />
                        </div>
                        <div className="relative aspect-[16/10] overflow-hidden bg-black">
                            <motion.div
                                style={
                                    reduceMotion ? undefined : { y: screenY }
                                }
                            >
                                <Image
                                    src={desktop.src}
                                    width={desktop.width}
                                    height={desktop.height}
                                    alt={`${project.title} 데스크톱 화면`}
                                    priority
                                    className="block h-auto w-full"
                                />
                            </motion.div>
                        </div>
                    </div>

                    {/* 폰 */}
                    <motion.div
                        style={
                            reduceMotion
                                ? undefined
                                : { y: phoneY, rotate: phoneRotate }
                        }
                        className="absolute -bottom-12 right-2 w-[30%] max-w-[240px] md:-bottom-20 md:-right-8 md:w-[22%]"
                    >
                        <div className="overflow-hidden rounded-[1.4rem] border-[5px] border-[#2a2a2a] bg-black shadow-[0_30px_80px_rgba(0,0,0,0.75)] ring-1 ring-white/10 md:rounded-[2.2rem] md:border-[8px]">
                            <Image
                                src={mobile.src}
                                width={mobile.width}
                                height={mobile.height}
                                alt={`${project.title} 모바일 화면`}
                                className="block h-auto w-full"
                            />
                        </div>
                    </motion.div>
                </motion.div>

                <p className="mt-20 text-center text-xs tracking-[0.2em] text-zinc-500 md:mt-28">
                    LIVE SERVICE — {host}
                </p>
            </Container>
        </section>
    );
};
