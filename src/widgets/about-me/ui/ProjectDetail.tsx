import type { ReactNode } from "react";
import Image from "next/image";
import { displayName } from "../lib/project-labels";
import { type Project, type ProjectDetail as Detail } from "../model";
import { Container, Eyebrow, SplitLayout } from "./layout";
import { Reveal } from "./motion";
import { CaseStudies, caseAnchor } from "./project-detail/CaseStudies";
import { DetailHero } from "./project-detail/DetailHero";
import { ExtraWorks } from "./project-detail/ExtraWorks";
import { MetricGrid } from "./project-detail/MetricGrid";
import { PageCurtain } from "./project-detail/PageCurtain";
import { ProjectNav } from "./project-detail/ProjectNav";
import { Showcase } from "./project-detail/Showcase";
import { TechMarquee, TechStackGrid } from "./project-detail/TechStack";

interface ProjectDetailProps {
    project: Project;
    detail: Detail;
    index: number;
    total: number;
    prev?: Project;
    next?: Project;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** 좌측 섹션 제목 + 우측 본문 */
const DetailBlock = ({
    eyebrow,
    title,
    children,
}: {
    eyebrow: string;
    title: string;
    children: ReactNode;
}) => (
    <Reveal>
        <section className="border-t border-white/10 py-16 md:py-24">
            <SplitLayout
                aside={
                    <>
                        <Eyebrow>{eyebrow}</Eyebrow>
                        <h2 className="mt-3 text-2xl font-bold tracking-tight text-white md:text-3xl">
                            {title}
                        </h2>
                    </>
                }
            >
                {children}
            </SplitLayout>
        </section>
    </Reveal>
);

/**
 * 프로젝트 상세 — 커튼 · 히어로 · 쇼케이스 · 지표 · 개요 · 기술 · 문제 해결 · 그 외 작업 · 회고 · 이전/다음.
 *
 * 강조 색은 브랜드 연보라(primary-000) 하나만 `--pj-accent`로 내려 시각화가 공유한다.
 * 다른 프로젝트로 넘어가면 key가 바뀌어 커튼·등장 애니메이션이 다시 재생된다.
 * overflow-x-clip은 sticky를 깨지 않으면서 가로 넘침(궤도·마퀴)만 잘라 낸다.
 */
export const ProjectDetail = ({
    project,
    detail,
    index,
    total,
    prev,
    next,
}: ProjectDetailProps) => {
    const gifs = project.images?.filter((src) => src.endsWith(".gif")) ?? [];
    const blocks = ["Overview", "Tech Stack", "Problem Solving"];
    if (detail.extras) blocks.push("More Works");
    if (detail.takeaway) blocks.push("Takeaway");
    const eyebrow = (title: string) => pad(blocks.indexOf(title) + 1);

    return (
        <main
            key={project.slug}
            className="overflow-x-clip [--pj-accent:#c9cbf8]"
        >
            <PageCurtain label={displayName(project)} />
            <DetailHero
                project={project}
                detail={detail}
                index={index}
                total={total}
            />

            {project.screens && (
                <Showcase project={project} screens={project.screens} />
            )}

            <Container>
                {gifs.length > 0 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {gifs.map((src, i) => (
                            <Reveal key={src} delay={i * 0.12}>
                                <div className="group relative aspect-[600/319] overflow-hidden rounded-lg border border-white/10 bg-[#202020]">
                                    <Image
                                        src={src}
                                        alt={`${project.title} 기능 미리보기 ${i + 1}`}
                                        fill
                                        unoptimized
                                        sizes="(max-width: 768px) 100vw, 540px"
                                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                    />
                                </div>
                            </Reveal>
                        ))}
                    </div>
                )}

                <MetricGrid metrics={detail.metrics} />

                <DetailBlock eyebrow={eyebrow("Overview")} title="Overview">
                    <div className="space-y-5 text-[15px] leading-relaxed text-zinc-300 md:text-base">
                        {detail.overview.map((p) => (
                            <p key={p}>{p}</p>
                        ))}
                    </div>
                    {/* 무엇을 했는지 한눈에 — 각 항목은 아래 케이스로 이어진다 */}
                    <ol className="mt-10 border-t border-white/10">
                        {detail.cases.map((item, i) => (
                            <li key={item.title}>
                                <a
                                    href={`#${caseAnchor(i)}`}
                                    className="group flex items-baseline gap-5 border-b border-white/10 py-4 transition-colors hover:bg-white/[0.02]"
                                >
                                    <span className="text-sm tabular-nums text-zinc-500">
                                        {pad(i + 1)}
                                    </span>
                                    <span className="flex-1 text-[15px] font-semibold text-white">
                                        {item.title}
                                    </span>
                                    <span className="text-zinc-600 transition-transform group-hover:translate-y-0.5 group-hover:text-white">
                                        ↓
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ol>
                </DetailBlock>

                <DetailBlock eyebrow={eyebrow("Tech Stack")} title="Tech Stack">
                    <TechStackGrid groups={project.techs} />
                </DetailBlock>
            </Container>

            <TechMarquee groups={project.techs} />

            <Container className="mt-16 md:mt-24">
                <CaseStudies
                    eyebrow={eyebrow("Problem Solving")}
                    cases={detail.cases}
                />
            </Container>

            {detail.extras && (
                <ExtraWorks
                    eyebrow={eyebrow("More Works")}
                    extras={detail.extras}
                />
            )}

            <Container>
                {detail.takeaway && (
                    <DetailBlock eyebrow={eyebrow("Takeaway")} title="Takeaway">
                        <p className="text-lg leading-relaxed text-zinc-300 md:text-xl">
                            {detail.takeaway}
                        </p>
                    </DetailBlock>
                )}

                <ProjectNav prev={prev} next={next} />
                <div className="h-24 md:h-40" />
            </Container>
        </main>
    );
};
