import { CSSProperties, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    motion,
    useScroll,
    useTransform,
    type MotionValue,
} from "framer-motion";
import { FaArrowRight, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { ROUTES } from "@shared/routes";
import { TECH } from "../config/tech-stack";
import { type ProjectDetail, projectDetails } from "../model";
import { SectionHeading } from "./motion";
import { TechIcon } from "./TechIcon";

/** 실서비스 스크린 프리뷰 — 호버하면 긴 화면이 천천히 스크롤되고 폰 목업이 떠오른다 */
const ProjectPreview = ({ project }: { project: ProjectDetail }) => {
    const { desktop, mobile } = project.screens;

    return (
        <div className="relative h-full min-h-[260px] overflow-hidden bg-black/40 md:min-h-[420px]">
            <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,var(--pj-accent),transparent_60%)] opacity-20"
            />
            <div className="absolute inset-x-6 top-8 bottom-0 overflow-hidden rounded-t-xl border border-b-0 border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] md:inset-x-10 md:top-12">
                <Image
                    src={desktop.src}
                    width={desktop.width}
                    height={desktop.height}
                    alt={`${project.name} 화면`}
                    className="absolute inset-0 h-full w-full object-cover object-top transition-[object-position] duration-[4000ms] ease-in-out group-hover:object-bottom"
                />
            </div>
            <div className="absolute bottom-4 right-4 w-[22%] max-w-[110px] translate-y-6 overflow-hidden rounded-[1rem] border-4 border-[#1d1d22] opacity-0 shadow-[0_20px_50px_rgba(0,0,0,0.7)] transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                <Image
                    src={mobile.src}
                    width={mobile.width}
                    height={mobile.height}
                    alt=""
                    className="block h-auto w-full"
                />
            </div>
        </div>
    );
};

/**
 * 스티키 스태킹 카드 한 장.
 * 컨테이너 전체의 스크롤 진행률에서 자기 구간 이후를 잘라 써서,
 * 다음 카드가 덮으며 올라올수록 이전 카드가 살짝 축소되며 뒤로 물러난다.
 */
const StackCard = ({
    project,
    index,
    total,
    progress,
}: {
    project: ProjectDetail;
    index: number;
    total: number;
    progress: MotionValue<number>;
}) => {
    const targetScale = 1 - (total - 1 - index) * 0.05;
    const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
    const techs = Array.from(new Set(project.techs.flatMap((g) => g.keys)));

    return (
        <div
            className="sticky mb-16 md:mb-24"
            style={
                {
                    top: `calc(10vh + ${index * 26}px)`,
                    "--pj-accent": project.accent,
                } as CSSProperties
            }
        >
            <motion.article
                style={{ scale }}
                className="group origin-top overflow-hidden rounded-3xl border border-white/10 bg-[#141419] shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
            >
                <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr]">
                    <div className="flex flex-col gap-5 p-7 md:p-12">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-black tracking-widest text-[var(--pj-accent)]">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="text-xs font-semibold tracking-[0.2em] text-zinc-500">
                                {project.company}
                            </span>
                        </div>

                        <div>
                            <h3 className="text-3xl font-black tracking-tight text-white md:text-5xl">
                                {project.name}
                                <span className="ml-3 text-base font-bold tracking-normal text-zinc-500 md:text-xl">
                                    {project.title}
                                </span>
                            </h3>
                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                <span className="rounded-full border border-[var(--pj-accent)]/40 px-3 py-1 text-xs font-semibold text-[var(--pj-accent)]">
                                    {project.role}
                                </span>
                                <span className="text-xs tracking-wider text-zinc-500">
                                    {project.period}
                                </span>
                            </div>
                        </div>

                        <p className="text-base font-bold leading-snug text-white md:text-lg">
                            {project.tagline}
                        </p>
                        <p className="text-sm leading-relaxed text-zinc-400">
                            {project.summary}
                        </p>

                        {/* 핵심 지표 2개 */}
                        <div className="grid grid-cols-2 gap-3">
                            {project.impact.slice(0, 2).map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
                                >
                                    <p className="text-2xl font-black text-[var(--pj-accent)]">
                                        {stat.prefix}
                                        {stat.value.toLocaleString()}
                                        {stat.suffix}
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-zinc-500">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* 기술 로고 */}
                        <ul className="flex flex-wrap gap-1.5">
                            {techs.map((tech) => (
                                <li
                                    key={tech}
                                    title={TECH[tech].label}
                                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition-transform hover:-translate-y-0.5"
                                >
                                    <TechIcon tech={tech} size={16} />
                                    <span className="sr-only">
                                        {TECH[tech].label}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-auto flex flex-wrap items-center gap-5 pt-2">
                            <Link
                                href={ROUTES.ABOUT_PROJECT(project.slug)}
                                className="group/cta inline-flex items-center gap-3 rounded-full bg-[var(--pj-accent)] px-5 py-2.5 text-sm font-bold text-[#08080b] transition-transform hover:scale-[1.03]"
                            >
                                케이스 스터디 보기
                                <FaArrowRight
                                    size={12}
                                    className="transition-transform group-hover/cta:translate-x-1"
                                />
                            </Link>
                            <a
                                href={project.link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/link inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 transition-colors hover:text-white"
                            >
                                {project.link.label}
                                <FaArrowUpRightFromSquare
                                    size={11}
                                    className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                                />
                            </a>
                        </div>
                    </div>

                    <ProjectPreview project={project} />
                </div>
            </motion.article>
        </div>
    );
};

/** 카드가 쌓이며 넘어가는 스티키 스택 프로젝트 쇼케이스 */
export const ProjectSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <section
            id="projects"
            className="mx-auto w-full max-w-[1200px] scroll-mt-16 px-6 py-28 md:px-10 md:py-40"
        >
            <SectionHeading
                index="04"
                title="Projects"
                sub="운영 중인 서비스에서 부딪히며 만든 것들. 카드를 넘기고, 케이스 스터디로 들어가 보세요."
            />

            <div ref={containerRef}>
                {projectDetails.map((project, i) => (
                    <StackCard
                        key={project.slug}
                        project={project}
                        index={i}
                        total={projectDetails.length}
                        progress={scrollYProgress}
                    />
                ))}
            </div>
        </section>
    );
};
