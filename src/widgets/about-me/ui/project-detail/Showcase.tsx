import { useRef } from "react";
import Image from "next/image";
import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
} from "framer-motion";
import { FaLock } from "react-icons/fa6";
import type { ProjectDetail } from "../../model";
import { Reveal } from "../motion";

/** 브라우저 프레임 뷰포트 비율 (16:10) */
const FRAME_RATIO = 10 / 16;

/**
 * 실서비스 스크린 쇼케이스.
 * 진입하며 눕혀 있던 브라우저가 세워지고(3D 틸트), 이후 스크롤에 맞춰
 * 프레임 안의 긴 스크린샷이 실제 페이지처럼 스크롤된다. 폰 목업은 반대로 떠오른다.
 */
export const Showcase = ({ project }: { project: ProjectDetail }) => {
    const ref = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const { desktop, mobile } = project.screens;

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    // 스크린샷이 프레임보다 길게 남는 만큼만 팬한다
    const panPercent = Math.max(
        0,
        (1 - FRAME_RATIO / (desktop.height / desktop.width)) * 100
    );

    const rotateX = useTransform(scrollYProgress, [0, 0.38], [24, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.38], [0.84, 1]);
    const screenY = useTransform(
        scrollYProgress,
        [0.32, 0.82],
        ["0%", `-${panPercent}%`]
    );
    const phoneY = useTransform(scrollYProgress, [0, 1], [160, -120]);
    const phoneRotate = useTransform(scrollYProgress, [0, 1], [8, -4]);
    const backdropX = useTransform(scrollYProgress, [0, 1], ["5%", "-35%"]);

    return (
        <section ref={ref} className="relative py-24 md:py-36">
            {/* 배경 대형 아웃라인 타이포 */}
            <motion.div
                aria-hidden
                style={reduceMotion ? undefined : { x: backdropX }}
                className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-[24vw] font-black leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)]"
            >
                {`${project.title} · ${project.title} · ${project.title}`}
            </motion.div>

            <div className="relative mx-auto w-full max-w-[1200px] px-6 [perspective:1600px] md:px-10">
                <motion.div
                    style={reduceMotion ? undefined : { rotateX, scale }}
                    className="relative origin-bottom will-change-transform"
                >
                    {/* 브라우저 */}
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141419] shadow-[0_40px_120px_rgba(0,0,0,0.6)] md:rounded-2xl">
                        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5 md:gap-2 md:px-4 md:py-3">
                            <span className="h-2 w-2 rounded-full bg-[#ff5f57] md:h-2.5 md:w-2.5" />
                            <span className="h-2 w-2 rounded-full bg-[#febc2e] md:h-2.5 md:w-2.5" />
                            <span className="h-2 w-2 rounded-full bg-[#28c840] md:h-2.5 md:w-2.5" />
                            <div className="mx-auto flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-1 text-[10px] text-zinc-400 md:px-6 md:text-xs">
                                <FaLock size={9} />
                                {project.link.label}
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
                                    alt={`${project.name} 데스크톱 화면`}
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
                        className="absolute -bottom-12 right-2 w-[30%] max-w-[250px] md:-bottom-20 md:-right-8 md:w-[22%]"
                    >
                        <div className="overflow-hidden rounded-[1.4rem] border-[5px] border-[#1d1d22] bg-black shadow-[0_30px_80px_rgba(0,0,0,0.75)] ring-1 ring-white/10 md:rounded-[2.2rem] md:border-[8px]">
                            <Image
                                src={mobile.src}
                                width={mobile.width}
                                height={mobile.height}
                                alt={`${project.name} 모바일 화면`}
                                className="block h-auto w-full"
                            />
                        </div>
                    </motion.div>
                </motion.div>

                <Reveal className="mt-20 md:mt-28" y={20}>
                    <p className="text-center text-xs tracking-[0.2em] text-zinc-500">
                        LIVE SERVICE — {project.link.label}
                    </p>
                </Reveal>
            </div>
        </section>
    );
};
