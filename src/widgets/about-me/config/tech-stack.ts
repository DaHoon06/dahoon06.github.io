import type { IconType } from "react-icons";
import {
    SiAmazonec2,
    SiAndroid,
    SiApacheecharts,
    SiAppstore,
    SiCloudflare,
    SiDjango,
    SiDocker,
    SiGithubactions,
    SiGoogleplay,
    SiGrafana,
    SiJest,
    SiLua,
    SiMongodb,
    SiMysql,
    SiNestjs,
    SiNextdotjs,
    SiNginx,
    SiNodedotjs,
    SiPaypal,
    SiPhp,
    SiPlaywright,
    SiPm2,
    SiPnpm,
    SiPrometheus,
    SiPython,
    SiReact,
    SiReactquery,
    SiRedis,
    SiSentry,
    SiSlack,
    SiSocketdotio,
    SiStyledcomponents,
    SiSwift,
    SiTurborepo,
    SiTypescript,
    SiVuedotjs,
} from "react-icons/si";

export interface TechMeta {
    label: string;
    /** 로고가 없는 도구는 모노그램으로 대신 그린다 */
    Icon?: IconType;
    /** 다크 배경 기준으로 보정한 브랜드 컬러 */
    color: string;
}

const TECH_MAP = {
    // Frontend
    nextjs: { label: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
    react: { label: "React", Icon: SiReact, color: "#61DAFB" },
    typescript: { label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
    tanstackQuery: {
        label: "TanStack Query",
        Icon: SiReactquery,
        color: "#FF4154",
    },
    vue: { label: "Vue.js", Icon: SiVuedotjs, color: "#4FC08D" },
    styledComponents: {
        label: "styled-components",
        Icon: SiStyledcomponents,
        color: "#DB7093",
    },
    echarts: { label: "ECharts", Icon: SiApacheecharts, color: "#E0566F" },
    turborepo: { label: "Turborepo", Icon: SiTurborepo, color: "#FF1E56" },
    pnpm: { label: "pnpm", Icon: SiPnpm, color: "#F69220" },
    playwright: { label: "Playwright", Icon: SiPlaywright, color: "#2EAD33" },
    jest: { label: "Jest", Icon: SiJest, color: "#E8435A" },

    // Backend
    nodejs: { label: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
    nestjs: { label: "NestJS", Icon: SiNestjs, color: "#E0234E" },
    django: { label: "Django REST", Icon: SiDjango, color: "#44B78B" },
    python: { label: "Python", Icon: SiPython, color: "#4B8BBE" },
    php: { label: "PHP", Icon: SiPhp, color: "#8F93D8" },
    socketio: { label: "Socket.io", Icon: SiSocketdotio, color: "#ffffff" },

    // Data
    mysql: { label: "MySQL", Icon: SiMysql, color: "#5B9BD5" },
    redis: { label: "Redis", Icon: SiRedis, color: "#FF4438" },
    mongodb: { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    lua: { label: "Lua", Icon: SiLua, color: "#8C8FF0" },

    // Infra · Ops
    docker: { label: "Docker", Icon: SiDocker, color: "#2496ED" },
    nginx: { label: "Nginx", Icon: SiNginx, color: "#1FB35A" },
    awsEc2: { label: "AWS EC2 · ECR", Icon: SiAmazonec2, color: "#FF9900" },
    githubActions: {
        label: "GitHub Actions",
        Icon: SiGithubactions,
        color: "#2088FF",
    },
    cloudflare: { label: "Cloudflare", Icon: SiCloudflare, color: "#F38020" },
    prometheus: { label: "Prometheus", Icon: SiPrometheus, color: "#E6522C" },
    grafana: { label: "Grafana · Loki", Icon: SiGrafana, color: "#F46800" },
    sentry: { label: "Sentry", Icon: SiSentry, color: "#A391F7" },
    pm2: { label: "PM2", Icon: SiPm2, color: "#9F8CFF" },
    artillery: { label: "Artillery", color: "#E4E4E7" },
    slack: { label: "Slack", Icon: SiSlack, color: "#E01E5A" },

    // Mobile · Payment
    android: { label: "Android (Java)", Icon: SiAndroid, color: "#3DDC84" },
    swift: { label: "iOS (Swift)", Icon: SiSwift, color: "#F05138" },
    paypal: { label: "PayPal", Icon: SiPaypal, color: "#1E9BD7" },
    googlePlay: { label: "Google Play", Icon: SiGoogleplay, color: "#34A853" },
    appStore: { label: "App Store", Icon: SiAppstore, color: "#0D96F6" },
} satisfies Record<string, TechMeta>;

export type TechKey = keyof typeof TECH_MAP;

/** 포트폴리오 전역에서 쓰는 기술 스택 레지스트리 (라벨 · 로고 · 브랜드 컬러) */
export const TECH: Record<TechKey, TechMeta> = TECH_MAP;
