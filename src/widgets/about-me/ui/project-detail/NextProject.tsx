import { CSSProperties, MouseEvent as ReactMouseEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import { ROUTES } from "@shared/routes";
import type { ProjectDetail } from "../../model";

/**
 * 다음 프로젝트 CTA.
 * 호버하면 아웃라인 타이틀이 다음 프로젝트 컬러로 왼쪽부터 채워지고,
 * 커서를 따라 다음 프로젝트 화면 미리보기가 떠다닌다.
 */
export const NextProject = ({ project }: { project: ProjectDetail }) => {
    const [hovered, setHovered] = useState(false);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const x = useSpring(mx, { stiffness: 160, damping: 22, mass: 0.4 });
    const y = useSpring(my, { stiffness: 160, damping: 22, mass: 0.4 });

    const handleMove = (e: ReactMouseEvent<HTMLAnchorElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
    };

    return (
        <section
            className="border-t border-white/10"
            style={{ "--next-accent": project.accent } as CSSProperties}
        >
            <Link
                href={ROUTES.ABOUT_PROJECT(project.slug)}
                onMouseMove={handleMove}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="group relative block overflow-hidden py-24 md:py-36"
            >
                <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
                    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                        <span className="h-px w-10 bg-[var(--next-accent)]" />
                        Next Project
                    </p>

                    <div className="mt-6 flex items-end justify-between gap-6">
                        <h2 className="relative text-[clamp(3rem,12vw,9.5rem)] font-black leading-[0.9] tracking-tight">
                            <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.45)]">
                                {project.title}
                            </span>
                            <span
                                aria-hidden
                                className="absolute inset-0 text-[var(--next-accent)] transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0_0_0)]"
                            >
                                {project.title}
                            </span>
                        </h2>
                        <span className="mb-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-500 group-hover:-rotate-45 group-hover:border-transparent group-hover:bg-[var(--next-accent)] group-hover:text-[#08080b] md:h-20 md:w-20">
                            <FaArrowRight size={18} />
                        </span>
                    </div>

                    <p className="mt-5 text-sm text-zinc-400 md:text-lg">
                        {project.name} — {project.tagline}
                    </p>
                </div>

                {/* 커서 팔로우 미리보기 (데스크톱) */}
                <motion.div
                    aria-hidden
                    style={{ x, y }}
                    animate={{
                        opacity: hovered ? 1 : 0,
                        scale: hovered ? 1 : 0.6,
                        rotate: hovered ? -4 : 0,
                    }}
                    transition={{ duration: 0.4 }}
                    className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[300px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)] md:block"
                >
                    <Image
                        src={project.screens.desktop.src}
                        width={project.screens.desktop.width}
                        height={project.screens.desktop.height}
                        alt=""
                        className="block h-[190px] w-full object-cover object-top"
                    />
                </motion.div>
            </Link>
        </section>
    );
};
