import type { TechKey } from "../config/tech-stack";

export type CareerType = "career" | "education" | "activity";

export interface CareerItem {
    title: string;
    company: string;
    period: string;
    description: string;
    type: CareerType;
    location: string;
}

export interface SkillCategory {
    category: string;
    items: TechKey[];
}

export const profileData = {
    name: "전다훈",
    nameEn: "Da-hoon Jeon",
    title: "Product Engineer",
    tagline: "서비스의 전체 흐름을 이해하고 변화를 만드는 엔지니어",
    email: "dahoon226@gmail.com",
    github: "https://github.com/DaHoon06",
} as const;

export const skillsData: SkillCategory[] = [
    {
        category: "Frontend",
        items: [
            "nextjs",
            "react",
            "typescript",
            "tanstackQuery",
            "vue",
            "turborepo",
            "pnpm",
            "playwright",
            "jest",
        ],
    },
    {
        category: "Backend · Data",
        items: [
            "nestjs",
            "nodejs",
            "django",
            "php",
            "mysql",
            "redis",
            "mongodb",
        ],
    },
    {
        category: "Infra · Ops",
        items: [
            "docker",
            "nginx",
            "awsEc2",
            "githubActions",
            "cloudflare",
            "prometheus",
            "grafana",
            "sentry",
            "artillery",
        ],
    },
    {
        category: "Mobile",
        items: ["android", "swift"],
    },
];

export const careerData: CareerItem[] = [
    {
        title: "Frontend Engineer",
        company: "(주) 인스티즈",
        period: "2024.12 - Present",
        description:
            "연예·K-POP 커뮤니티 '인스티즈'와 음원차트 'iChart'. 레거시 PHP의 NestJS·Next.js 무중단 전환, 결제 시스템, 프론트엔드 성능, 인프라·모니터링",
        type: "career",
        location: "Seoul, Korea",
    },
    {
        title: "Product Engineer",
        company: "(주) 피앰아이",
        period: "2021.10 - 2024.12",
        description:
            "B2B2C 설문 플랫폼 '유니서베이' 프론트엔드·백엔드 전반 · 2년 차부터 개발 리드(3명)",
        type: "career",
        location: "Seoul, Korea",
    },
    {
        title: "컴퓨터과학과 (3학년 편입)",
        company: "한국방송통신대학교",
        period: "2024.03 - Present",
        description: "재학 중",
        type: "education",
        location: "Seoul, Korea",
    },
    {
        title: "AI 활용 서비스 기획 및 UX/UI 과정",
        company: "패스트캠퍼스",
        period: "2026.06 - 2026.10",
        description: "[KDT] INNER CIRCLE : PM/UXUI Course 12기",
        type: "activity",
        location: "Seoul, Korea",
    },
    {
        title: "UI/UX 스마트 콘텐츠 융합 웹 개발 과정",
        company: "KH 정보교육원",
        period: "2021.03 - 2021.08",
        description: "웹 개발 교육 과정 수료",
        type: "activity",
        location: "Seoul, Korea",
    },
];
