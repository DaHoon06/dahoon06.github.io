import { MouseEvent as ReactMouseEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import cn from "@shared/lib/cn";
import { ROUTES } from "@shared/routes";
import { displayName } from "../../lib/project-labels";
import type { Project } from "../../model";

/**
 * 이전/다음 프로젝트 카드.
 * 호버하면 아웃라인 타이틀이 왼쪽부터 흰색으로 채워지고,
 * 커서를 따라 해당 프로젝트 화면 미리보기가 떠다닌다.
 */
const NavCard = ({
    project,
    direction,
}: {
    project: Project;
    direction: "prev" | "next";
}) => {
    const [hovered, setHovered] = useState(false);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const x = useSpring(mx, { stiffness: 160, damping: 22, mass: 0.4 });
    const y = useSpring(my, { stiffness: 160, damping: 22, mass: 0.4 });
    const preview = project.screens?.desktop;
    const isNext = direction === "next";

    const handleMove = (e: ReactMouseEvent<HTMLAnchorElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
    };

    return (
        <Link
            href={ROUTES.ABOUT_PROJECT(project.slug)}
            onMouseMove={handleMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={cn(
                "group relative block overflow-hidden bg-[#161616] py-12 md:py-16",
                isNext ? "text-right sm:pl-8" : "sm:pr-8"
            )}
        >
            <span className="inline-flex items-center gap-2 text-sm text-zinc-500">
                {isNext ? (
                    <>
                        다음 프로젝트 <ArrowRight size={14} />
                    </>
                ) : (
                    <>
                        <ArrowLeft size={14} /> 이전 프로젝트
                    </>
                )}
            </span>
            <p className="relative mt-4 text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-none tracking-tight">
                <span className="text-transparent [-webkit-text-stroke:1.2px_rgba(255,255,255,0.5)]">
                    {displayName(project)}
                </span>
                <span
                    aria-hidden
                    className="absolute inset-0 text-white transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0_0_0)]"
                >
                    {displayName(project)}
                </span>
            </p>
            <p className="mt-3 text-sm text-zinc-500">{project.title}</p>

            {preview && (
                <motion.div
                    aria-hidden
                    style={{ x, y }}
                    animate={{
                        opacity: hovered ? 1 : 0,
                        scale: hovered ? 1 : 0.6,
                        rotate: hovered ? (isNext ? -4 : 4) : 0,
                    }}
                    transition={{ duration: 0.4 }}
                    className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[260px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)] md:block"
                >
                    <Image
                        src={preview.src}
                        width={preview.width}
                        height={preview.height}
                        alt=""
                        className="block h-[160px] w-full object-cover object-top"
                    />
                </motion.div>
            )}
        </Link>
    );
};

export const ProjectNav = ({
    prev,
    next,
}: {
    prev?: Project;
    next?: Project;
}) => (
    <nav className="grid grid-cols-1 gap-px border-y border-white/10 bg-white/10 sm:grid-cols-2">
        {prev ? (
            <NavCard project={prev} direction="prev" />
        ) : (
            <div className="hidden bg-[#161616] sm:block" />
        )}
        {next && <NavCard project={next} direction="next" />}
    </nav>
);
