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

export interface TechGroup {
    type: string;
    stacks: TechKey[];
}

export interface ProjectScreen {
    src: string;
    width: number;
    height: number;
}

export interface Project {
    /** 상세 페이지 경로 — /about-me/projects/[slug] */
    slug: string;
    title: string;
    description: string;
    role?: string;
    period?: string;
    company: string;
    techs: TechGroup[];
    /** 실서비스 캡처 — 상세 페이지 쇼케이스와 목록 프리뷰에 쓴다 */
    screens?: { desktop: ProjectScreen; mobile: ProjectScreen };
    images?: string[];
    link?: string;
    github?: string;
}

export interface SkillCategory {
    category: string;
    description: string;
    items: TechKey[];
}

export interface StackRatio {
    label: string;
    note: string;
    percent: number;
}

export const profileData = {
    name: "전다훈",
    nameEn: "Da-hoon Jeon",
    title: "Frontend Developer",
    bio: [
        "서비스를 사용자 경험부터 운영 환경까지 하나의 흐름으로 바라봅니다.",
        "프론트엔드·백엔드·인프라를 경험하며 서비스가 실제로 동작하는 방식과 맥락을 이해하는 데 집중해 왔습니다.",
        "익숙한 방식에 머무르기보다 필요한 변화를 고민하고, 운영 환경에 안정적으로 적용합니다.",
    ],
    email: "dahoon226@gmail.com",
    github: "https://github.com/DaHoon06",
    linkedin: "https://linkedin.com",
    stats: {
        experience: "5+",
        projects: "10+",
    },
} as const;

export const skillsData: SkillCategory[] = [
    {
        category: "Frontend",
        description:
            "Next.js 15 모노레포에서 화면 구조·캐시·번들을 설계하고, 실사용자 지표(LCP·INP)로 성능을 측정하며 개선합니다.",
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
        description:
            "레거시 PHP를 NestJS로 옮기며 인증·결제처럼 되돌리기 어려운 경계를 설계하고, Django로 차트 API를 만들었습니다.",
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
        description:
            "EC2 6대 통합 모니터링, Docker·ECR 배포 통일, Cloudflare R2·CDN 이관까지 운영 환경을 직접 다룹니다.",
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
        description:
            "Android·iOS WebView 앱의 결제·푸시 네이티브 브릿지와 빌드·스토어 배포를 운영합니다.",
        items: ["android", "swift"],
    },
];

export const stackRatioData: StackRatio[] = [
    { label: "Front-end", note: "주력 분야", percent: 60 },
    { label: "Back-end", note: "API·인증·결제", percent: 25 },
    { label: "Infra", note: "배포·모니터링", percent: 15 },
];

export const careerData: CareerItem[] = [
    {
        title: "Frontend Engineer",
        company: "인스티즈(Instiz)",
        period: "2024.12 - Present",
        description:
            "연예·K-POP 커뮤니티 '인스티즈'와 음원차트 'iChart'. 레거시 PHP의 NestJS·Next.js 무중단 전환, 결제 시스템, 프론트엔드 성능, 인프라·모니터링을 맡고 있습니다.",
        type: "career",
        location: "Seoul, Korea",
    },
    {
        title: "Product Engineer",
        company: "피앰아이(PMI)",
        period: "2021.10 - 2024.12",
        description:
            "B2B2C 설문 플랫폼 '유니서베이'를 MVP부터 프론트엔드·백엔드 구분 없이 담당했고, 2년 차부터 개발 리드(3명)를 맡았습니다.",
        type: "career",
        location: "Seoul, Korea",
    },
    {
        title: "컴퓨터과학과 (3학년 편입)",
        company: "한국방송통신대학교",
        period: "2024.03 - Present",
        description: "컴퓨터과학과 재학",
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
        description: "UI / UX 스마트 콘텐츠 융합 웹 개발자 과정",
        type: "activity",
        location: "Seoul, Korea",
    },
];

const MOBILE_SCREEN = { width: 780, height: 1688 };

export const projectsData: Project[] = [
    {
        slug: "instiz",
        title: "인스티즈(Instiz)",
        description:
            "국내 대표 연예·K-POP 커뮤니티. 레거시 PHP 서비스를 운영하면서 NestJS API 서버와 Next.js 서비스·운영툴로의 무중단 전환을 주도하고, 결제 정합성과 인프라·모니터링까지 맡고 있습니다.",
        role: "Frontend Engineer · Lead",
        period: "2024.12 - Present",
        company: "인스티즈",
        techs: [
            {
                type: "Frontend",
                stacks: [
                    "nextjs",
                    "react",
                    "typescript",
                    "tanstackQuery",
                    "turborepo",
                    "pnpm",
                    "playwright",
                ],
            },
            {
                type: "Backend",
                stacks: ["nestjs", "nodejs", "php", "mysql", "redis", "lua"],
            },
            {
                type: "Infra",
                stacks: [
                    "docker",
                    "nginx",
                    "awsEc2",
                    "githubActions",
                    "cloudflare",
                    "prometheus",
                    "grafana",
                    "sentry",
                    "pm2",
                ],
            },
            {
                type: "Mobile",
                stacks: [
                    "android",
                    "swift",
                    "paypal",
                    "googlePlay",
                    "appStore",
                ],
            },
        ],
        screens: {
            desktop: {
                src: "/images/project/instiz/instiz-desktop.webp",
                width: 1440,
                height: 1040,
            },
            mobile: {
                src: "/images/project/instiz/instiz-mobile.webp",
                ...MOBILE_SCREEN,
            },
        },
        images: ["/images/project/instiz/instiz-desktop.webp"],
        link: "https://www.instiz.net",
    },
    {
        slug: "ichart",
        title: "아이차트(iChart)",
        description:
            "6개 음원 플랫폼 순위를 통합 점수로 보여 주는 음원차트. PHP 화면을 Next.js로 전면 이관하고, 측정부터 갖춘 뒤 캐시·번들·서버 연결을 고쳐 실사용자 LCP 33%·INP 40%를 개선했습니다.",
        role: "Frontend Engineer · Lead",
        period: "2024.12 - Present",
        company: "인스티즈",
        techs: [
            {
                type: "Frontend",
                stacks: [
                    "nextjs",
                    "react",
                    "typescript",
                    "tanstackQuery",
                    "echarts",
                    "turborepo",
                ],
            },
            {
                type: "Backend",
                stacks: ["django", "python", "mysql", "redis"],
            },
            {
                type: "Infra",
                stacks: ["cloudflare", "sentry", "artillery", "pm2", "docker"],
            },
        ],
        screens: {
            desktop: {
                src: "/images/project/ichart/ichart-desktop.webp",
                width: 1440,
                height: 2200,
            },
            mobile: {
                src: "/images/project/ichart/ichart-mobile.webp",
                ...MOBILE_SCREEN,
            },
        },
        images: ["/images/project/ichart/ichart-desktop.webp"],
        link: "https://ichart.kr",
    },
    {
        slug: "unisurvey",
        title: "유니서베이(Unisurvey)",
        description:
            "B2B2C 설문 플랫폼. MVP 단계부터 프론트엔드·백엔드 구분 없이 만들고, 개발 리드로서 대용량 결과 처리(다운로드 15초 → 1초)와 Vue → Next.js 점진 전환을 이끌었습니다.",
        role: "Product Engineer · 개발 리드 (3명)",
        period: "2021.10 - 2024.12",
        company: "피앰아이",
        techs: [
            {
                type: "Frontend",
                stacks: [
                    "nextjs",
                    "react",
                    "vue",
                    "typescript",
                    "tanstackQuery",
                    "styledComponents",
                    "turborepo",
                ],
            },
            {
                type: "Backend",
                stacks: ["nestjs", "nodejs", "mongodb", "socketio"],
            },
            {
                type: "Infra",
                stacks: ["docker", "awsEc2"],
            },
        ],
        screens: {
            desktop: {
                src: "/images/project/pmi/unisurvey-desktop.webp",
                width: 1440,
                height: 2600,
            },
            mobile: {
                src: "/images/project/pmi/unisurvey-mobile.webp",
                ...MOBILE_SCREEN,
            },
        },
        images: [
            "/images/project/pmi/unisurvey-preview1.gif",
            "/images/project/pmi/unisurvey-preview2.gif",
        ],
        link: "https://unisurvey.co.kr",
    },
];
