import type { GetStaticPaths, GetStaticProps } from "next";
import CustomHead from "@shared/ui/heads/CustomHead";
import {
    ProjectDetailView,
    getProjectDetail,
    projectDetails,
} from "@widgets/about-me";
import { AboutLayout } from "@widgets/layouts";

interface ProjectDetailPageProps {
    slug: string;
}

export default function ProjectDetailPage({ slug }: ProjectDetailPageProps) {
    const project = getProjectDetail(slug);
    if (!project) return null;

    const meta = {
        title: `${project.name} (${project.title}) | 전다훈 포트폴리오`,
        description: `${project.tagline} — ${project.summary}`,
        url: `https://blog.dahoon06.com/about-me/projects/${project.slug}`,
        image: project.screens.desktop.src,
        name: "전다훈 포트폴리오",
    };

    return (
        <>
            <CustomHead {...meta} />
            <AboutLayout>
                <ProjectDetailView project={project} />
            </AboutLayout>
        </>
    );
}

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: projectDetails.map((project) => ({
        params: { slug: project.slug },
    })),
    fallback: false,
});

export const getStaticProps: GetStaticProps<ProjectDetailPageProps> = async ({
    params,
}) => ({
    props: { slug: String(params?.slug) },
});
