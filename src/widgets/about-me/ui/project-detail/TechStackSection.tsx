import { CSSProperties, MouseEvent as ReactMouseEvent, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import cn from "@shared/lib/cn";
import { TECH, type TechKey } from "../../config/tech-stack";
import type { ProjectDetail } from "../../model";
import { EASE_OUT, Reveal, SectionHeading } from "../motion";
import { TechIcon } from "../TechIcon";

const gridVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05 } },
};

const tileVariants: Variants = {
    hidden: { opacity: 0, y: 32, scale: 0.88, filter: "blur(8px)" },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        transition: { duration: 0.7, ease: [...EASE_OUT] },
    },
};

/** 커서를 따라 브랜드 컬러 스포트라이트가 번지는 기술 타일 */
const TechTile = ({ tech }: { tech: TechKey }) => {
    const ref = useRef<HTMLDivElement>(null);
    const { label, color } = TECH[tech];

    const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };

    return (
        <motion.div
            ref={ref}
            variants={tileVariants}
            onMouseMove={handleMove}
            style={{ "--brand": color } as CSSProperties}
            className="group relative flex aspect-square flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-[color-mix(in_srgb,var(--brand)_55%,transparent)]"
        >
            <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    background:
                        "radial-gradient(160px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--brand) 24%, transparent), transparent 70%)",
                }}
            />
            <span className="relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-110 group-hover:drop-shadow-[0_0_16px_var(--brand)]">
                <TechIcon tech={tech} size={36} />
            </span>
            <span className="relative px-2 text-center text-[11px] font-semibold leading-tight text-zinc-400 transition-colors group-hover:text-white md:text-xs">
                {label}
            </span>
        </motion.div>
    );
};

/** 프로젝트에 쓰인 로고를 크게 흘리는 풀블리드 마퀴 */
const TechMarquee = ({
    techs,
    reverse,
}: {
    techs: TechKey[];
    reverse?: boolean;
}) => {
    const copy = (hidden: boolean) => (
        <div aria-hidden={hidden} className="flex items-center gap-12 pr-12">
            {techs.map((tech) => (
                <span
                    key={tech}
                    className="flex items-center gap-4 whitespace-nowrap"
                >
                    <TechIcon tech={tech} size={40} />
                    <span className="text-3xl font-black tracking-tight text-white/80 md:text-5xl">
                        {TECH[tech].label}
                    </span>
                </span>
            ))}
        </div>
    );

    return (
        <div className="group flex overflow-hidden py-5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <div
                className={cn(
                    "flex w-max group-hover:[animation-play-state:paused] motion-reduce:[animation:none]",
                    reverse
                        ? "[animation:pf-marquee-reverse_48s_linear_infinite]"
                        : "[animation:pf-marquee_48s_linear_infinite]"
                )}
            >
                {copy(false)}
                {copy(true)}
            </div>
        </div>
    );
};

/** 그룹별 기술 타일 그리드 + 로고 마퀴 */
export const TechStackSection = ({ project }: { project: ProjectDetail }) => {
    const techs = Array.from(new Set(project.techs.flatMap((g) => g.keys)));
    const half = Math.ceil(techs.length / 2);

    return (
        <section className="py-24 md:py-32">
            <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
                <SectionHeading
                    index="02"
                    title="Tech Stack"
                    sub="계층을 가리지 않고, 문제가 있는 곳의 도구를 썼습니다."
                />

                <div className="flex flex-col gap-10 md:gap-14">
                    {project.techs.map((group) => (
                        <div
                            key={group.group}
                            className="grid grid-cols-1 gap-4 md:grid-cols-[180px_1fr] md:gap-8"
                        >
                            <Reveal y={20}>
                                <p className="flex items-baseline gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 md:pt-3">
                                    {group.group}
                                    <span className="text-[var(--pj-accent)]">
                                        {group.keys.length}
                                    </span>
                                </p>
                            </Reveal>
                            <motion.div
                                variants={gridVariants}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, margin: "-8% 0px" }}
                                className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:gap-3 lg:grid-cols-6"
                            >
                                {group.keys.map((tech) => (
                                    <TechTile key={tech} tech={tech} />
                                ))}
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-20 border-y border-white/10 md:mt-28">
                <TechMarquee techs={techs.slice(0, half)} />
                <div className="h-px bg-white/[0.06]" />
                <TechMarquee techs={techs.slice(half)} reverse />
            </div>
        </section>
    );
};
