import { CSSProperties, MouseEvent as ReactMouseEvent, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import cn from "@shared/lib/cn";
import { TECH, type TechKey } from "../../config/tech-stack";
import type { TechGroup } from "../../model";
import { EASE_OUT } from "../motion";
import { TechIcon } from "../TechIcon";

const gridVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05 } },
};

const tileVariants: Variants = {
    hidden: { opacity: 0, y: 28, scale: 0.9, filter: "blur(8px)" },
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
            className="group relative flex aspect-square flex-col items-center justify-center gap-3 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] transition-colors duration-300 hover:border-[color-mix(in_srgb,var(--brand)_50%,transparent)]"
        >
            <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    background:
                        "radial-gradient(150px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--brand) 22%, transparent), transparent 70%)",
                }}
            />
            <span className="relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-110 group-hover:drop-shadow-[0_0_16px_var(--brand)]">
                <TechIcon tech={tech} size={32} />
            </span>
            <span className="relative px-2 text-center text-[11px] leading-tight text-zinc-400 transition-colors group-hover:text-white md:text-xs">
                {label}
            </span>
        </motion.div>
    );
};

/** 그룹별 기술 타일 그리드 — 상세 페이지 Tech Stack 블록 본문 */
export const TechStackGrid = ({ groups }: { groups: TechGroup[] }) => (
    <div className="space-y-10">
        {groups.map((group) => (
            <div key={group.type}>
                <p className="mb-4 flex items-baseline gap-2 text-sm text-zinc-500">
                    {group.type}
                    <span className="text-xs text-zinc-600">
                        {group.stacks.length}
                    </span>
                </p>
                <motion.div
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-8% 0px" }}
                    className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5"
                >
                    {group.stacks.map((tech) => (
                        <TechTile key={tech} tech={tech} />
                    ))}
                </motion.div>
            </div>
        ))}
    </div>
);

const MarqueeRow = ({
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
                    className="flex items-center gap-4 whitespace-nowrap text-white/75"
                >
                    <TechIcon tech={tech} size={36} colored={false} />
                    <span className="text-3xl font-bold tracking-tight md:text-5xl">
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
                        ? "[animation:pf-marquee-reverse_52s_linear_infinite]"
                        : "[animation:pf-marquee_52s_linear_infinite]"
                )}
            >
                {copy(false)}
                {copy(true)}
            </div>
        </div>
    );
};

/** 프로젝트에 쓰인 로고를 크게 흘리는 풀블리드 마퀴 (모노톤, 두 줄 역방향) */
export const TechMarquee = ({ groups }: { groups: TechGroup[] }) => {
    const techs = Array.from(new Set(groups.flatMap((g) => g.stacks)));
    const half = Math.ceil(techs.length / 2);

    return (
        <div aria-hidden className="border-y border-white/10">
            <MarqueeRow techs={techs.slice(0, half)} />
            <div className="h-px bg-white/[0.06]" />
            <MarqueeRow techs={techs.slice(half)} reverse />
        </div>
    );
};
