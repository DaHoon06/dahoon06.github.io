import { useRef } from "react";
import Link from "next/link";
import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
} from "framer-motion";
import { FaArrowLeft, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { ROUTES } from "@shared/routes";
import type { ProjectDetail } from "../../model";
import { EASE_OUT, KineticLine, Reveal } from "../motion";
import { TechOrbit } from "./TechOrbit";

const pad = (n: number) => String(n).padStart(2, "0");

/** 커튼이 걷히는 타이밍에 맞춰 히어로 요소가 순서대로 들어온다 */
const INTRO_DELAY = 0.85;

interface DetailHeroProps {
    project: ProjectDetail;
    index: number;
    total: number;
}

/**
 * 상세 히어로 — 키네틱 대형 타이틀 + 기술 궤도 + 주요 정보 테이블.
 * 스크롤하면 타이틀은 아래로 밀리며 사라지고, 궤도는 커지며 뒤로 빠진다.
 */
export const DetailHero = ({ project, index, total }: DetailHeroProps) => {
    const ref = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
    const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
    const orbitScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
    const orbitOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

    const techs = Array.from(new Set(project.techs.flatMap((g) => g.keys)));
    const meta = [
        { label: "Period", value: project.period },
        { label: "Company", value: project.company },
        { label: "Role", value: project.role },
        { label: "Scope", value: project.scope },
    ];

    return (
        <section ref={ref} className="relative pt-24 md:pt-28">
            {/* 그리드 + 악센트 글로우 */}
            <div
                aria-hidden
                className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
            />
            <div
                aria-hidden
                className="absolute -top-40 right-[-15%] h-[70vw] max-h-[900px] w-[70vw] max-w-[900px] rounded-full bg-[var(--pj-accent)] opacity-[0.12] blur-[120px]"
            />

            <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-10">
                <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: INTRO_DELAY, duration: 0.6 }}
                    className="flex items-center justify-between text-xs font-semibold tracking-[0.25em] text-zinc-500"
                >
                    <Link
                        href={`${ROUTES.ABOUT}#projects`}
                        className="group flex items-center gap-2 transition-colors hover:text-white"
                    >
                        <FaArrowLeft className="transition-transform group-hover:-translate-x-1" />
                        PROJECTS
                    </Link>
                    <span>
                        ({pad(index + 1)} / {pad(total)})
                    </span>
                </motion.div>

                <div className="relative mt-12 md:mt-20 md:min-h-[440px]">
                    <motion.div
                        style={
                            reduceMotion
                                ? undefined
                                : { y: titleY, opacity: titleOpacity }
                        }
                        className="relative z-10 md:pb-10"
                    >
                        <motion.p
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                delay: INTRO_DELAY + 0.1,
                                duration: 0.7,
                                ease: [...EASE_OUT],
                            }}
                            className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-zinc-400 md:text-sm"
                        >
                            <span className="h-px w-10 bg-[var(--pj-accent)]" />
                            CASE STUDY · {project.name}
                        </motion.p>

                        <div className="select-none text-[clamp(3.2rem,12.5vw,10rem)] font-black leading-[0.9] tracking-tight">
                            <KineticLine
                                text={project.title}
                                delay={INTRO_DELAY + 0.15}
                                className="text-white"
                            />
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: INTRO_DELAY + 0.7,
                                duration: 0.9,
                                ease: [...EASE_OUT],
                            }}
                            className="mt-6 max-w-xl text-xl font-bold leading-snug text-white md:text-3xl"
                        >
                            {project.tagline}
                        </motion.p>
                    </motion.div>

                    {/* 기술 궤도 — 모바일에선 타이틀 아래, 데스크톱에선 타이틀 뒤 우측 */}
                    <motion.div
                        style={
                            reduceMotion
                                ? undefined
                                : { scale: orbitScale, opacity: orbitOpacity }
                        }
                        className="mx-auto mt-4 w-[86vw] max-w-[420px] md:absolute md:-right-[6%] md:-top-24 md:mt-0 md:w-[46vw] md:max-w-[560px]"
                    >
                        <TechOrbit techs={techs} />
                    </motion.div>
                </div>

                {/* 주요 정보 — 라인이 그려진 뒤 값이 떠오른다 */}
                <dl className="relative z-10 mt-14 grid grid-cols-2 md:mt-20 md:grid-cols-5">
                    {meta.map((item, i) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: INTRO_DELAY + 0.9 + i * 0.08,
                                duration: 0.7,
                                ease: [...EASE_OUT],
                            }}
                            className="relative py-5 pr-4"
                        >
                            <motion.span
                                aria-hidden
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                    delay: INTRO_DELAY + 0.8 + i * 0.08,
                                    duration: 0.9,
                                    ease: [...EASE_OUT],
                                }}
                                className="absolute inset-x-0 top-0 h-px origin-left bg-white/15"
                            />
                            <dt className="text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-500">
                                {item.label}
                            </dt>
                            <dd className="mt-2 text-sm font-semibold text-white md:text-[15px]">
                                {item.value}
                            </dd>
                        </motion.div>
                    ))}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: INTRO_DELAY + 1.25,
                            duration: 0.7,
                            ease: [...EASE_OUT],
                        }}
                        className="relative py-5 pr-4"
                    >
                        <motion.span
                            aria-hidden
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                                delay: INTRO_DELAY + 1.15,
                                duration: 0.9,
                                ease: [...EASE_OUT],
                            }}
                            className="absolute inset-x-0 top-0 h-px origin-left bg-white/15"
                        />
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-500">
                            Service
                        </dt>
                        <dd className="mt-2">
                            <a
                                href={project.link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--pj-accent)] md:text-[15px]"
                            >
                                {project.link.label}
                                <FaArrowUpRightFromSquare
                                    size={11}
                                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                            </a>
                        </dd>
                    </motion.div>
                </dl>

                <Reveal className="relative z-10 mt-12 md:mt-16">
                    <p className="max-w-3xl text-base leading-relaxed text-zinc-300 md:text-xl md:leading-relaxed">
                        {project.summary}
                    </p>
                </Reveal>
            </div>
        </section>
    );
};
