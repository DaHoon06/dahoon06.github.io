import { CSSProperties } from "react";
import {
    type ProjectDetail,
    getNextProject,
    projectDetails,
} from "../../model";
import { CaseStudies } from "./CaseStudies";
import { DetailHero } from "./DetailHero";
import { ExtraWorks } from "./ExtraWorks";
import { Gallery } from "./Gallery";
import { ImpactStats } from "./ImpactStats";
import { NextProject } from "./NextProject";
import { PageCurtain } from "./PageCurtain";
import { Showcase } from "./Showcase";
import { TechStackSection } from "./TechStackSection";

/**
 * 프로젝트 상세(케이스 스터디) 페이지 본문.
 *
 * 프로젝트 악센트를 `--pj-accent`로 주입해 하위 섹션이 같은 톤을 공유한다.
 * 다음 프로젝트로 넘어가면 같은 라우트라도 key가 바뀌어 커튼·등장 애니메이션이 다시 재생된다.
 * overflow-x-clip은 sticky를 깨지 않으면서 가로 넘침(궤도·마퀴)만 잘라 낸다.
 */
export const ProjectDetailView = ({ project }: { project: ProjectDetail }) => {
    const index = projectDetails.findIndex((p) => p.slug === project.slug);
    const next = getNextProject(project.slug);

    return (
        <div
            key={project.slug}
            style={{ "--pj-accent": project.accent } as CSSProperties}
            className="relative overflow-x-clip bg-[#08080b] selection:bg-[var(--pj-accent)] selection:text-black"
        >
            <PageCurtain label={project.title} />
            <DetailHero
                project={project}
                index={index}
                total={projectDetails.length}
            />
            <Showcase project={project} />
            {project.gallery && (
                <Gallery items={project.gallery} name={project.name} />
            )}
            <ImpactStats stats={project.impact} />
            <TechStackSection project={project} />
            <CaseStudies cases={project.cases} />
            {project.extras && <ExtraWorks extras={project.extras} />}
            {next && <NextProject project={next} />}
        </div>
    );
};
