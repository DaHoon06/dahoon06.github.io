import { useRef } from "react";
import Link from "next/link";
import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ROUTES } from "@shared/routes";
import { displayName, hostOf } from "../../lib/project-labels";
import type { Project, ProjectDetail } from "../../model";
import { Container } from "../layout";
import { EASE_OUT, KineticLine } from "../motion";
import { TechOrbit } from "./TechOrbit";

const pad = (n: number) => String(n).padStart(2, "0");

/** 커튼이 걷히는 타이밍에 맞춰 히어로 요소가 순서대로 들어온다 */
const INTRO_DELAY = 0.85;

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [...EASE_OUT] },
});

interface DetailHeroProps {
    project: Project;
    detail: ProjectDetail;
    index: number;
    total: number;
}

/**
 * 상세 히어로 — 키네틱 대형 타이틀 + 기술 궤도 + 주요 정보.
 * 스크롤하면 타이틀은 아래로 밀리며 사라지고, 궤도는 커지며 뒤로 빠진다.
 */
export const DetailHero = ({
    project,
    detail,
    index,
    total,
}: DetailHeroProps) => {
    const ref = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const titleOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
    const orbitScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
    const orbitOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

    const techs = Array.from(new Set(project.techs.flatMap((g) => g.stacks)));
    const meta = [
        ["회사", project.company],
        ["역할", project.role],
        ["기간", project.period],
    ].filter((item): item is [string, string] => Boolean(item[1]));

    return (
        <header ref={ref} className="relative pt-28 md:pt-36">
            {/* 모노톤 배경 — 상단 빛 번짐 + 도트 필드 (메인 히어로와 같은 결) */}
            <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_75%_0%,rgba(255,255,255,0.08),transparent_70%)]"
            />
            <div
                aria-hidden
                className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_75%_15%,black_10%,transparent_60%)]"
            />

            <Container className="relative">
                <motion.div {...fadeUp(INTRO_DELAY)}>
                    <Link
                        href={ROUTES.ABOUT_PROJECTS}
                        className="group inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
                    >
                        <ArrowLeft
                            size={14}
                            className="transition-transform group-hover:-translate-x-0.5"
                        />
                        Projects
                    </Link>
                </motion.div>

                <div className="relative mt-10 md:mt-14 md:min-h-[440px]">
                    <motion.div
                        style={
                            reduceMotion
                                ? undefined
                                : { y: titleY, opacity: titleOpacity }
                        }
                        className="relative z-10"
                    >
                        <motion.p
                            {...fadeUp(INTRO_DELAY + 0.05)}
                            className="text-sm text-zinc-500"
                        >
                            <span className="text-white">{pad(index + 1)}</span>{" "}
                            / {pad(total)} · {project.title}
                        </motion.p>
                        <h1 className="mt-4 select-none text-[clamp(3rem,10vw,7.5rem)] font-bold leading-[0.95] tracking-tight text-white">
                            <KineticLine
                                text={displayName(project)}
                                delay={INTRO_DELAY + 0.1}
                            />
                        </h1>
                        <motion.p
                            {...fadeUp(INTRO_DELAY + 0.6)}
                            className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-zinc-200 md:text-2xl"
                        >
                            {detail.summary}
                        </motion.p>
                    </motion.div>

                    {/* 기술 궤도 — 모바일에선 타이틀 아래, 데스크톱에선 타이틀 뒤 우측 */}
                    <motion.div
                        style={
                            reduceMotion
                                ? undefined
                                : { scale: orbitScale, opacity: orbitOpacity }
                        }
                        className="mx-auto mt-6 w-[86vw] max-w-[400px] md:absolute md:-right-[4%] md:-top-20 md:mt-0 md:w-[44vw] md:max-w-[500px]"
                    >
                        <TechOrbit techs={techs} />
                    </motion.div>
                </div>

                {/* 주요 정보 — 라인이 그려진 뒤 값이 떠오른다 */}
                <dl className="relative z-10 mt-12 grid grid-cols-2 gap-x-6 md:mt-16 md:grid-cols-4">
                    {meta.map(([label, value], i) => (
                        <motion.div
                            key={label}
                            {...fadeUp(INTRO_DELAY + 0.8 + i * 0.08)}
                            className="relative py-6 text-sm"
                        >
                            <motion.span
                                aria-hidden
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                    delay: INTRO_DELAY + 0.7 + i * 0.08,
                                    duration: 0.9,
                                    ease: [...EASE_OUT],
                                }}
                                className="absolute inset-x-0 top-0 h-px origin-left bg-white/15"
                            />
                            <dt className="text-zinc-500">{label}</dt>
                            <dd className="mt-1 text-zinc-200">{value}</dd>
                        </motion.div>
                    ))}
                    {project.link && (
                        <motion.div
                            {...fadeUp(INTRO_DELAY + 1.05)}
                            className="relative py-6 text-sm"
                        >
                            <motion.span
                                aria-hidden
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                    delay: INTRO_DELAY + 0.95,
                                    duration: 0.9,
                                    ease: [...EASE_OUT],
                                }}
                                className="absolute inset-x-0 top-0 h-px origin-left bg-white/15"
                            />
                            <dt className="text-zinc-500">서비스</dt>
                            <dd className="mt-1">
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-1 text-white hover:underline"
                                >
                                    {hostOf(project.link)}
                                    <ArrowUpRight
                                        size={13}
                                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                </a>
                            </dd>
                        </motion.div>
                    )}
                </dl>
            </Container>
        </header>
    );
};
