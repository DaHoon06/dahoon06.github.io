import type { TechKey } from "../config/tech-stack";

/*
 * 프로젝트 상세(케이스 스터디) 데이터.
 * 문장 안의 `**강조**`는 UI에서 프로젝트 악센트 컬러로 하이라이트된다.
 * 출처: 2026.12.05 이력서 · 경력기술서 (Figma)
 */

export interface FlowNode {
    id: string;
    label: string;
    sub?: string;
    /** viewBox(1000 x height) 기준 노드 중심 좌표 */
    x: number;
    y: number;
    accent?: boolean;
}

export interface FlowEdge {
    from: string;
    to: string;
    label?: string;
}

export interface CompareRow {
    label: string;
    before: number;
    after: number;
    unit: string;
}

export type CaseVisual =
    | {
          type: "flow";
          caption: string;
          height: number;
          nodes: FlowNode[];
          edges: FlowEdge[];
      }
    | { type: "compare"; caption: string; rows: CompareRow[]; note?: string }
    | { type: "table"; caption: string; columns: string[]; rows: string[][] }
    | { type: "cache-timeline"; caption: string; chips: string[] };

export interface CaseSolution {
    label: string;
    text: string;
}

export interface ProjectCase {
    title: string;
    lead: string;
    problem?: string;
    solutions: CaseSolution[];
    principle?: { title: string; text: string };
    visuals?: CaseVisual[];
    results: string[];
    note?: string;
}

export interface ImpactStat {
    value: number;
    /** 카운트 시작값 — 43→2처럼 줄어드는 지표는 큰 값에서 내려온다 */
    from?: number;
    prefix?: string;
    suffix?: string;
    label: string;
    detail: string;
}

export interface ProjectExtra {
    title: string;
    desc: string;
    tags: string[];
}

export interface ProjectScreen {
    src: string;
    width: number;
    height: number;
}

export interface ProjectDetail {
    slug: string;
    /** 히어로 대형 타이포 */
    title: string;
    name: string;
    tagline: string;
    summary: string;
    accent: string;
    company: string;
    role: string;
    period: string;
    scope: string;
    link: { label: string; href: string };
    techs: { group: string; keys: TechKey[] }[];
    screens: { desktop: ProjectScreen; mobile: ProjectScreen };
    gallery?: ProjectScreen[];
    impact: ImpactStat[];
    cases: ProjectCase[];
    extras?: ProjectExtra[];
}

const MOBILE_SIZE = { width: 780, height: 1688 };

export const projectDetails: ProjectDetail[] = [
    {
        slug: "instiz",
        title: "INSTIZ",
        name: "인스티즈",
        tagline: "멈추지 않는 커뮤니티를, 멈추지 않고 옮기다",
        summary:
            "국내 대표 연예·K-POP 커뮤니티 '인스티즈'의 레거시 PHP 서비스를 운영하면서 NestJS API 서버와 Next.js 서비스·운영툴로의 전환을 주도했습니다. 인증·결제처럼 틀리면 되돌리기 어려운 경계를 직접 설계했고, 프론트엔드부터 서버 모니터링까지 계층을 가리지 않고 맡고 있습니다.",
        accent: "#4ade80",
        company: "(주) 인스티즈",
        role: "Frontend Engineer · Lead",
        period: "2024.12 — 현재",
        scope: "Frontend · Backend · Infra",
        link: { label: "instiz.net", href: "https://www.instiz.net" },
        techs: [
            {
                group: "Frontend",
                keys: [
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
                group: "Backend",
                keys: ["nestjs", "nodejs", "php", "django"],
            },
            { group: "Data", keys: ["mysql", "redis", "lua"] },
            {
                group: "Infra · Ops",
                keys: [
                    "docker",
                    "nginx",
                    "awsEc2",
                    "githubActions",
                    "cloudflare",
                    "prometheus",
                    "grafana",
                    "sentry",
                    "pm2",
                    "slack",
                ],
            },
            {
                group: "Mobile · Payment",
                keys: ["android", "swift", "paypal", "googlePlay", "appStore"],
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
                ...MOBILE_SIZE,
            },
        },
        impact: [
            {
                value: 40,
                suffix: "+",
                label: "무중단 전환 화면",
                detail: "마이페이지·설정·결제·본인인증·출석·알림",
            },
            {
                value: 30,
                suffix: "+",
                label: "이관한 레거시 도메인",
                detail: "게시판·회원·포인트·출석·등업·결제",
            },
            {
                value: 2,
                from: 43,
                suffix: "s",
                label: "집계 배치 처리 시간",
                detail: "43초 → 2초 · 6,300만 건 테이블 (95% 단축)",
            },
            {
                value: 6,
                label: "통합 관측 EC2 서버",
                detail: "Prometheus · Grafana · Loki + Slack 알림",
            },
        ],
        cases: [
            {
                title: "레거시 PHP의 NestJS·Next.js 무중단 전환",
                lead: "PHP 모놀리스를 서비스 중단 없이, 사용자가 다시 로그인하지 않도록 화면 단위로 옮기는 전환 구조를 설계부터 주도했습니다.",
                problem:
                    "게시판·회원·결제·알림 전 범위가 PHP 모놀리스여서 한 번에 바꿀 수도, 서비스를 멈출 수도 없었습니다. 전환 기간에 사용자는 PHP 화면과 Next.js 화면을 오가므로 URL·쿠키·로그인 상태가 그대로 이어져야 했고, 신규 서버는 레거시와 같은 DB·Redis를 공유하면서 같은 동작을 보장해야 했습니다.",
                solutions: [
                    {
                        label: "점진적 서비스 전환",
                        text: "같은 도메인에서 **Nginx 경로 분기**로 PHP와 Next.js를 공존시키고 화면 단위로 전환했습니다. 첫 대상은 SEO 의존이 낮으면서 가장 어려운 세션·결제 경계를 먼저 검증할 수 있는 **40여 화면**. 문제가 생기면 분기만 원복해 즉시 레거시로 돌아갑니다.",
                    },
                    {
                        label: "인증 호환성 확보 (세션 브리지)",
                        text: "별도 세션 저장소나 변환 계층 없이 **PHP 세션을 로그인의 단일 기준**으로 두고, JWT는 거기서 파생되는 값으로 설계했습니다. NestJS가 PHP 직렬화 포맷을 직접 읽고 써서 로그인·로그아웃·계정 전환이 양쪽에 그대로 반영됩니다.",
                    },
                    {
                        label: "공유 Redis 보호",
                        text: "레거시 세션을 바꾸는 경로를 한 서비스로 모으고 전부 **Lua로 원자화**해, PHP의 동시 쓰기를 덮어쓰거나 파기된 세션을 되살리지 않게 했습니다. TTL을 늘리면 신규 키가 공유 Redis를 잠식하므로 레거시와 같은 12시간을 유지했습니다.",
                    },
                    {
                        label: "보안 · 장애 격리",
                        text: "실재가 확인된 세션 ID만 재사용해 세션 픽세이션을 막았습니다. Redis 장애 시에는 10초 차단 창 동안 유효한 JWT를 통과시키고, 판정할 수 없는 요청은 401이 아닌 **503으로 구분해 전 회원 로그아웃을 막았습니다**.",
                    },
                    {
                        label: "Next.js 경계 처리",
                        text: "미들웨어가 PHP 세션 쿠키로 JWT를 발급받고, 갱신 쿠키를 요청 헤더에도 반영(`NextResponse.next({ request })`)해 같은 요청의 서버 컴포넌트가 비로그인으로 그려지던 문제를 해결했습니다.",
                    },
                    {
                        label: "레거시 도메인 이관 · 회귀 차단",
                        text: 'PHP 함수를 읽고 **"같은 입력에 같은 결과"를 테스트로 고정**한 뒤 30여 도메인을 옮겼습니다. 신규 화면 → 쿠키 → 레거시 PHP 동작까지 관통하는 호환 E2E를 PR 머지 게이트로 운영합니다.',
                    },
                    {
                        label: "공통 개발 기반",
                        text: "NestJS 모노레포(서비스·운영·배치 3개 앱 + 공용 라이브러리)와 Next.js 모노레포(pnpm·Turborepo, **앱 5개·패키지 9개**)를 구성해 인스티즈·iChart·운영툴이 레거시 호환 계층을 함께 씁니다.",
                    },
                ],
                visuals: [
                    {
                        type: "flow",
                        caption:
                            "같은 도메인 · 같은 쿠키 — 분기 규칙만 바꾸면 화면 단위로 오가는 구조",
                        height: 420,
                        nodes: [
                            {
                                id: "user",
                                label: "사용자",
                                sub: "같은 도메인 · 쿠키",
                                x: 100,
                                y: 210,
                            },
                            {
                                id: "nginx",
                                label: "Nginx",
                                sub: "화면 단위 경로 분기",
                                x: 330,
                                y: 210,
                                accent: true,
                            },
                            {
                                id: "php",
                                label: "PHP 레거시",
                                sub: "분기 원복 시 즉시 복귀",
                                x: 580,
                                y: 90,
                            },
                            {
                                id: "next",
                                label: "Next.js",
                                sub: "전환된 40여 화면",
                                x: 580,
                                y: 330,
                                accent: true,
                            },
                            {
                                id: "redis",
                                label: "Redis",
                                sub: "PHP 세션 = 단일 기준",
                                x: 860,
                                y: 90,
                            },
                            {
                                id: "nest",
                                label: "NestJS",
                                sub: "세션 브리지 · JWT 파생",
                                x: 860,
                                y: 330,
                                accent: true,
                            },
                        ],
                        edges: [
                            { from: "user", to: "nginx" },
                            { from: "nginx", to: "php" },
                            { from: "nginx", to: "next" },
                            { from: "php", to: "redis", label: "세션 쓰기" },
                            { from: "next", to: "nest", label: "JWT" },
                            { from: "nest", to: "redis", label: "Lua 원자화" },
                        ],
                    },
                ],
                results: [
                    "레거시 로그인 사용자가 **재로그인 없이** 신규 화면으로 넘어가고, 분기를 원복해도 로그인이 유지됩니다.",
                    "iChart는 **전면 이관**을 마쳤고, 인스티즈는 운영 배포 후 일부 회원 대상으로 단계적 공개를 진행하고 있습니다.",
                ],
            },
            {
                title: "결제 시스템 정합성 개선 · 지급 안정성 확보",
                lead: "외부 PG와 내부 상태가 어긋나도 지급은 정확히 한 번, 환불은 중복 없이 처리되도록 결제 경로를 다시 설계했습니다.",
                problem:
                    '결제 수단은 포트원·PayPal·Google Play·App Store 4종이고 상태 모델이 제각각이었습니다. 운영자가 동시에 처리하면 중복 환불될 수 있었고, Google Play에 소비 확정을 보내지 않아 3일 뒤 자동 환불되는 매출 누수가 있었습니다. 결제창 콜백이 유실되면 "결제됐는데 미지급", 콜백과 웹훅이 동시에 오면 이중 지급이 생길 수 있는 구조였습니다.',
                solutions: [
                    {
                        label: "결제 지급 경로 이중화",
                        text: "결제창 콜백 외에 **웹훅을 두 번째 확정 경로**로 추가했습니다. 웹훅 페이로드는 신호로만 쓰고, PG에 재조회한 금액·상태로 결제를 확정합니다.",
                    },
                    {
                        label: "지급 1회 보장",
                        text: "PG 거래번호에 **UNIQUE**를 두고, 지급은 상태 조건부 갱신(**CAS, PAID → GRANTED**)에 성공한 요청만 수행합니다. UNIQUE는 결제 행이 두 번 생기는 것을, CAS는 같은 행이 두 번 지급되는 것을 막습니다.",
                    },
                    {
                        label: "지급 원자성",
                        text: "아이템·포인트 지급, 결제 상태 전이, 구매 이력을 **단일 트랜잭션**으로 묶었습니다. PG 조회와 금액 대조는 트랜잭션 앞에서 끝내 외부 호출이 트랜잭션을 늘리지 않게 했습니다.",
                    },
                    {
                        label: "대사 배치로 자동 복구",
                        text: "Google Play 소비 확정 배치를 **전 결제 수단의 PG 승인 ↔ 내부 지급 대사**로 확장해 미지급 건을 자동으로 재지급합니다. 지급이 멱등이라 재지급해도 안전합니다.",
                    },
                    {
                        label: "환불 동시성 제어",
                        text: "수 초짜리 PG 호출 동안 트랜잭션을 열어 두지 않도록, 트랜잭션과 독립된 **결제 단위 MySQL 네임드 락**으로 직렬화하고 락 획득 후 재조회로 바뀐 상태를 반영했습니다. PG 콘솔 환불은 취소 가능 잔액 검증으로 막습니다.",
                    },
                    {
                        label: "환불 상태 전이 · 공용 PG 클라이언트",
                        text: "PayPal PENDING 환불을 처리 중으로 기록해 재환불을 차단하고, 포트원·PayPal·Google Play의 조회·환불을 **하나의 인터페이스**로 통합했습니다.",
                    },
                ],
                principle: {
                    title: "설계 원칙",
                    text: "PG는 우리 DB 트랜잭션에 참여할 수 없습니다. 그래서 정합성을 하나의 트랜잭션이 아니라 ① 락·CAS·UNIQUE에 의한 직렬화와 멱등 ② 상태 전이 기록 ③ 사후 대사, **세 겹**으로 만들었습니다.",
                },
                visuals: [
                    {
                        type: "flow",
                        caption:
                            "콜백 · 웹훅 · 재시도가 겹쳐도 지급은 한 번으로 수렴",
                        height: 420,
                        nodes: [
                            {
                                id: "callback",
                                label: "결제창 콜백",
                                sub: "1차 확정 경로",
                                x: 135,
                                y: 80,
                            },
                            {
                                id: "webhook",
                                label: "PG 웹훅",
                                sub: "페이로드는 신호로만",
                                x: 135,
                                y: 210,
                            },
                            {
                                id: "batch",
                                label: "대사 배치",
                                sub: "PG 승인 ↔ 내부 지급",
                                x: 135,
                                y: 340,
                            },
                            {
                                id: "verify",
                                label: "PG 재조회",
                                sub: "금액 · 상태 대조",
                                x: 405,
                                y: 210,
                                accent: true,
                            },
                            {
                                id: "cas",
                                label: "UNIQUE + CAS",
                                sub: "PAID → GRANTED",
                                x: 640,
                                y: 210,
                                accent: true,
                            },
                            {
                                id: "tx",
                                label: "단일 트랜잭션",
                                sub: "지급 · 상태 · 이력",
                                x: 885,
                                y: 210,
                            },
                        ],
                        edges: [
                            { from: "callback", to: "verify" },
                            { from: "webhook", to: "verify" },
                            { from: "batch", to: "verify", label: "재지급" },
                            { from: "verify", to: "cas" },
                            { from: "cas", to: "tx", label: "1회" },
                        ],
                    },
                ],
                results: [
                    "콜백·웹훅·재시도가 겹쳐도 결제 1건의 **지급은 1회로 수렴**하고, 콜백이 유실된 결제도 웹훅과 대사 배치로 자동 지급됩니다.",
                    "운영자 동시 처리와 외부 경로 환불까지 **중복 환불을 차단**했고, Google Play 자동 환불로 새던 **매출 누수를 막았습니다**.",
                ],
                note: "환불 동시성 제어·상태 전이·소비 확정 배치·공용 PG 클라이언트는 운영 중이며, 지급 멱등성·단일 트랜잭션·웹훅 재조회 확정·대사 배치 확장은 구현을 마치고 운영 반영을 앞두고 있습니다 (2026.12 기준).",
            },
            {
                title: "서비스 인프라 · 모니터링 · 운영",
                lead: "서버 6대의 상태를 한곳에서 보고 알림받는 체계를 만들고, 6,300만 건 테이블을 쓰는 집계 배치를 43초에서 2초로 줄였습니다.",
                problem:
                    "화면 멈춤을 추적하니 원인은 핵심 지면인 '이슈 게시글'을 10분마다 갱신하는 배치였습니다. 6,300만 건 테이블을 풀스캔하고 정렬(filesort)까지 하고 있었습니다.",
                solutions: [
                    {
                        label: "모니터링 구축",
                        text: "AWS EC2 6대에 Prometheus·Grafana·Loki를 구축해 **서버 자원·Node.js 프로세스·로그를 한곳에서 관측**하고, Slack으로 장애 알림을 받도록 연동했습니다.",
                    },
                    {
                        label: "집계 배치 개선",
                        text: "실행 계획(EXPLAIN)과 컬럼 카디널리티를 분석해 **등치 → 정렬 → 범위 순서의 복합 인덱스**로 재설계하고 filesort를 없앴습니다. 인덱스 범위는 쓰기 비용과 함께 따져 정했습니다.",
                    },
                    {
                        label: "배포 통일 · 무중단 배포",
                        text: "앱별 GitHub Actions 배포를 Docker → AWS ECR → 배스천 경유의 같은 형태로 통일하고, API 서버는 **Blue/Green**으로 무중단 배포합니다.",
                    },
                    {
                        label: "런타임 메모리 안정화",
                        text: "앱마다 **Node 힙 상한 < PM2 재시작 기준 < 컨테이너 메모리 한도**를 한 쌍으로 산정해, 메모리가 넘쳐도 컨테이너 강제 종료가 아니라 PM2 재시작으로 끝나도록 했습니다.",
                    },
                    {
                        label: "배포 락 결함 수정",
                        text: "배포 스크립트의 호스트 락이 자식 프로세스에 상속돼 배포 후에도 풀리지 않고 다음 앱 배포가 멈추던 결함을 찾아 고쳤습니다.",
                    },
                    {
                        label: "레거시 PHP 운영",
                        text: "운영 중인 레거시의 **PHP 7.2 → 8.5 업그레이드**에서 199개 파일의 호환 수정을 맡아 무중단으로 전환했고, 파일 업로드를 FTP에서 Cloudflare R2·CDN으로 일원화했습니다.",
                    },
                    {
                        label: "모바일 앱 운영",
                        text: "Java 기반 Android·Swift 기반 iOS WebView 앱의 결제·푸시 네이티브 브릿지를 연동하고, 빌드·버전 관리·스토어 배포를 운영합니다.",
                    },
                ],
                visuals: [
                    {
                        type: "compare",
                        caption: "이슈 게시글 집계 배치 (10분 주기)",
                        rows: [
                            {
                                label: "처리 시간",
                                before: 43,
                                after: 2,
                                unit: "초",
                            },
                        ],
                        note: "6,300만 건 테이블 · 풀스캔 + filesort 제거",
                    },
                ],
                results: [
                    "집계 배치 처리 시간이 **43초에서 2초로 95%** 줄었고, 10분마다 반복되던 DB 점유와 화면 멈춤이 사라졌습니다.",
                    "서버 6대의 자원·프로세스·로그를 **한 화면에서 보고 Slack으로 알림**받습니다.",
                ],
            },
        ],
        extras: [
            {
                title: "레거시 운영 어드민 전면 이관",
                desc: "PHP 운영툴을 Next.js·NestJS로 옮겨 운영 화면 40개·API 170여 개를 구축했습니다. 허위 신고가 닫히지 않던 결함을 함께 고쳤고, 1초를 넘기던 순찰 목록 조회는 병렬화와 집계 분리로 개선했습니다.",
                tags: ["Next.js", "NestJS", "화면 40개", "API 170+"],
            },
            {
                title: "레거시 PayPal 결제 구축",
                desc: "레거시 PHP에 PayPal 결제를 주문 사전 기록 → 승인 → 웹훅 처리 → 환불 크론까지 설계·구현했습니다. 유료 상품 구매 이력 테이블을 신설해 Android 인앱 결제 기록도 구매 토큰 기준으로 바꿨습니다.",
                tags: ["PHP", "PayPal", "Webhook", "Cron"],
            },
            {
                title: "상품 마스터 DB",
                desc: "코드에 하드코딩된 상품 정의를 상품 마스터 DB로 옮기고(플래그로 단계 이행), Google Play·App Store와 비교해 차이가 있는 상품만 반영합니다. 반영 전후로 지역·판매 설정을 검사·재조회합니다.",
                tags: ["MySQL", "Google Play", "App Store"],
            },
        ],
    },
    {
        slug: "ichart",
        title: "iChart",
        name: "아이차트",
        tagline: "매시 갱신되는 음원차트를, 측정하고 다시 빠르게",
        summary:
            "6개 음원 플랫폼 순위를 통합 점수로 보여 주는 음원차트 서비스입니다. PHP 서버 렌더링이던 화면을 Next.js로 전면 이관하고, 측정 도구부터 갖춘 뒤 캐시·번들·서버 연결을 차례로 고쳐 실사용자 LCP를 33%, INP를 40% 개선했습니다.",
        accent: "#7c9cff",
        company: "(주) 인스티즈",
        role: "Frontend Engineer · Lead",
        period: "2024.12 — 현재",
        scope: "Frontend · API · Performance",
        link: { label: "ichart.kr", href: "https://ichart.kr" },
        techs: [
            {
                group: "Frontend",
                keys: [
                    "nextjs",
                    "react",
                    "typescript",
                    "tanstackQuery",
                    "echarts",
                    "turborepo",
                    "pnpm",
                ],
            },
            { group: "Backend", keys: ["django", "python", "nestjs"] },
            { group: "Data", keys: ["mysql", "redis"] },
            {
                group: "Infra · Ops",
                keys: ["cloudflare", "sentry", "artillery", "pm2", "docker"],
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
                ...MOBILE_SIZE,
            },
        },
        impact: [
            {
                value: 33,
                prefix: "-",
                suffix: "%",
                label: "LCP (p75)",
                detail: "2,312ms → 1,543ms",
            },
            {
                value: 40,
                prefix: "-",
                suffix: "%",
                label: "INP (p75)",
                detail: "280ms → 168ms",
            },
            {
                value: 43,
                prefix: "-",
                suffix: "%",
                label: "공통 번들",
                detail: "444KB → 252KB",
            },
            {
                value: 35,
                prefix: "-",
                suffix: "%",
                label: "First Load JS",
                detail: "585KB → 380KB",
            },
        ],
        cases: [
            {
                title: "계측 먼저, 갱신 주기에 맞춘 캐시",
                lead: "코드를 고치기 전에 측정 수단부터 갖추고, 차트가 실제로 바뀌는 시각에만 캐시가 짧아지도록 만들었습니다.",
                problem:
                    "iChart는 PHP 서버 렌더링이라 성능을 잴 수단이 없었습니다. 차트는 매시 :30~:40에만 갱신되는데 이 주기를 캐시에 반영할 방법이 없었습니다.",
                solutions: [
                    {
                        label: "계측 먼저",
                        text: "Cloudflare Web Analytics(실사용자 측정)·Sentry·Artillery 부하 테스트를 갖추고, **측정 → 개선 → 재측정** 순서로 진행했습니다.",
                    },
                    {
                        label: "갱신 주기에 맞춘 캐시",
                        text: "페이지 재생성 주기(revalidate)를 **현재 시각의 함수**로 만들었습니다. :00~:30에는 다음 :30까지 캐시하고, :30~:40 갱신 구간에는 5~10초로 짧게 둡니다. 클라이언트(TanStack Query)도 같은 규칙을 씁니다.",
                    },
                    {
                        label: "데이터별 캐시 수명",
                        text: "곡·아티스트 상세는 데이터별로 캐시 수명을 나눴습니다 — **곡 정보 24시간 · 차트인 기록 7일 · 점수 30분**.",
                    },
                    {
                        label: "이미지 처리 위임",
                        text: "앨범 커버 변환이 렌더링과 서버 메모리를 다투지 않도록, 커스텀 이미지 로더를 공통 패키지로 만들어 **4개 앱의 이미지 변환을 Cloudflare R2·CDN**으로 넘겼습니다.",
                    },
                ],
                visuals: [
                    {
                        type: "cache-timeline",
                        caption: "revalidate = f(현재 시각)",
                        chips: ["곡 정보 24h", "차트인 기록 7d", "점수 30m"],
                    },
                ],
                results: [
                    "갱신 구간 밖에서는 캐시를 길게, 갱신 직후에는 짧게 — **신선도와 속도를 같이** 가져갑니다.",
                ],
            },
            {
                title: "번들 원인 분해",
                lead: "번들에 자산이 실리는 이유를 네 갈래로 나눠 하나씩 걷어 냈습니다.",
                problem:
                    "Next.js 전환 후 공통 청크 444KB · First Load JS 585KB로 번들이 무거웠고, 보이는 링크마다 서버 렌더가 일어나 마이페이지 진입 한 번에 최대 18페이지가 렌더되고 있었습니다.",
                solutions: [
                    {
                        label: "아이콘 폰트 서브셋",
                        text: "4,843개 아이콘 전체(CSS 290KB + 폰트 1,333KB) 중 실사용은 200개 미만. 소스를 스캔해 **쓰는 아이콘만 담는 서브셋 빌드**를 매 빌드 자동 재생성합니다.",
                    },
                    {
                        label: "환경별 모듈 분리 · 동적 로딩",
                        text: "개발용 프록시·계측 SDK·목 서버는 **환경 변수 하나로 빌드 분기**, ECharts·에디터는 첫 화면 기준으로 분리해 동적 로딩합니다.",
                    },
                    {
                        label: "불필요한 서버 렌더 제거",
                        text: "보이는 링크마다 서버 렌더하던 prefetch를 **hover·touch·focus 시점에만** 하도록 바꿔, 진입 한 번에 최대 18페이지가 렌더되던 것을 없앴습니다.",
                    },
                ],
                visuals: [
                    {
                        type: "table",
                        caption: "번들에 실리는 이유 → 처리",
                        columns: ["원인", "발견", "처리"],
                        rows: [
                            [
                                "운영에 불필요",
                                "개발용 API 프록시·계측 SDK·목 서버가 환경 구분 없이 포함",
                                "환경 변수 하나로 개발·운영·E2E 빌드 분기",
                            ],
                            [
                                "첫 화면에 불필요",
                                "차트 라이브러리(ECharts)·에디터가 공통 청크에 포함",
                                "첫 화면 기준 분리, 동적 로딩",
                            ],
                            [
                                "과대 자산",
                                "아이콘 폰트 4,843개 전체 포함, 실사용 200개 미만",
                                "쓰는 아이콘만 담는 서브셋 빌드, 매 빌드 자동 재생성",
                            ],
                            [
                                "렌더링 차단",
                                "아이콘 폰트 요청이 레이아웃 CSS 파싱 뒤에야 시작",
                                "폰트 선언 분리 + preload",
                            ],
                        ],
                    },
                    {
                        type: "compare",
                        caption: "개선 전 vs 개선 후",
                        rows: [
                            {
                                label: "LCP (p75)",
                                before: 2312,
                                after: 1543,
                                unit: "ms",
                            },
                            {
                                label: "INP (p75)",
                                before: 280,
                                after: 168,
                                unit: "ms",
                            },
                            {
                                label: "공통 번들",
                                before: 444,
                                after: 252,
                                unit: "KB",
                            },
                            {
                                label: "First Load JS",
                                before: 585,
                                after: 380,
                                unit: "KB",
                            },
                        ],
                        note: "LCP·INP는 Cloudflare Web Analytics 실사용자 측정값 (ichart.kr, p75, 개선 전 2주 vs 개선 후 4주)",
                    },
                ],
                results: [
                    "공통 번들 **43%**, First Load JS **35%** 감소.",
                    "개선 후 Core Web Vitals는 **LCP·INP·CLS 전 항목 Good**입니다.",
                ],
            },
            {
                title: "서버 연결 · 오류 복구",
                lead: "Redis가 멈춰도 요청이 같이 멈추지 않도록, 오류가 나도 사용자가 스스로 복구되도록 만들었습니다.",
                problem:
                    "Redis가 응답하지 않으면 Next.js 서버 요청이 최대 60초 묶였고, Sentry에는 원인별로 구분되지 않은 오류가 쌓였습니다.",
                solutions: [
                    {
                        label: "Redis 연결 관리",
                        text: "미들웨어와 서버 번들이 각자 만들어 PM2 워커당 2개였던 연결을 **워커별 싱글톤 1개**로 합치고, 연결 2초·명령 1초 타임아웃을 두었습니다.",
                    },
                    {
                        label: "오류 수집 정책",
                        text: "Sentry 오류를 **청크·Hydration·네트워크** 등 유형별로 나눠 샘플링·지문 정책을 적용하고, 외부 스크립트·앱 웹뷰 오류는 걸러 냈습니다.",
                    },
                    {
                        label: "자동 복구",
                        text: "배포 버전 불일치로 나는 청크 로딩 오류는 새로고침으로, 렌더링 오류는 홈 화면 복귀로 자동 복구하고, **30초 안에 재발하면 반복하지 않게** 했습니다.",
                    },
                ],
                visuals: [
                    {
                        type: "compare",
                        caption: "Redis 무응답 시 요청 대기",
                        rows: [
                            {
                                label: "최대 대기",
                                before: 60,
                                after: 1,
                                unit: "초",
                            },
                        ],
                        note: "PM2 워커당 Redis 연결 2개 → 싱글톤 1개",
                    },
                ],
                results: [
                    "Redis 무응답 시 60초 묶이던 요청을 **1초 안에** 끝냅니다.",
                ],
            },
            {
                title: "차트 API · 전면 이관",
                lead: "6개 음원 플랫폼 순위를 하나의 점수로 환산하는 계층과 차트·곡·아티스트 API를 설계했습니다.",
                solutions: [
                    {
                        label: "점수 산출 계층",
                        text: "멜론·지니·벅스·바이브·플로·유튜브 **6개 플랫폼 순위를 통합 점수**로 환산하는 계층과 차트·곡·아티스트 API를 Django로 설계했습니다.",
                    },
                    {
                        label: "수집기",
                        text: "지니 스트리밍 수집기를 개발했고, 전체 수집 파이프라인은 팀원과 협업했습니다.",
                    },
                    {
                        label: "Next.js 전면 이관",
                        text: "PHP 화면을 Next.js로 전환하고 차트 갱신 주기에 맞춘 캐시 정책을 적용해 **iChart 전면 이관**을 마쳤습니다.",
                    },
                ],
                visuals: [
                    {
                        type: "flow",
                        caption: "6개 플랫폼 → 통합 점수 → iChart",
                        height: 360,
                        nodes: [
                            {
                                id: "src1",
                                label: "멜론 · 지니",
                                x: 120,
                                y: 70,
                            },
                            {
                                id: "src2",
                                label: "벅스 · 바이브",
                                x: 120,
                                y: 180,
                            },
                            {
                                id: "src3",
                                label: "플로 · 유튜브",
                                x: 120,
                                y: 290,
                            },
                            {
                                id: "score",
                                label: "점수 산출 계층",
                                sub: "Django",
                                x: 420,
                                y: 180,
                                accent: true,
                            },
                            {
                                id: "api",
                                label: "차트 · 곡 · 아티스트 API",
                                sub: "Django REST",
                                x: 660,
                                y: 180,
                            },
                            {
                                id: "web",
                                label: "iChart",
                                sub: "Next.js",
                                x: 885,
                                y: 180,
                                accent: true,
                            },
                        ],
                        edges: [
                            { from: "src1", to: "score" },
                            { from: "src2", to: "score" },
                            { from: "src3", to: "score" },
                            { from: "score", to: "api" },
                            { from: "api", to: "web" },
                        ],
                    },
                ],
                results: [
                    "iChart는 PHP에서 Next.js로 **전면 이관**을 마쳤습니다.",
                ],
            },
        ],
    },
    {
        slug: "unisurvey",
        title: "UNISURVEY",
        name: "유니서베이",
        tagline: "설문 플랫폼을 MVP부터, 그리고 대용량까지",
        summary:
            "설문 전문 기업 피앰아이의 B2B2C 설문 플랫폼 '유니서베이'를 MVP 단계부터 프론트엔드·백엔드 구분 없이 만들고 고도화했습니다. 2년 차부터는 개발 리드(3명)를 맡아 대용량 결과 처리, 결제 정합성, Vue → Next.js 점진 전환을 이끌었습니다.",
        accent: "#38bdf8",
        company: "(주) 피앰아이",
        role: "Product Engineer · 개발 리드 (3명)",
        period: "2021.10 — 2024.12",
        scope: "Frontend · Backend",
        link: { label: "unisurvey.co.kr", href: "https://unisurvey.co.kr" },
        techs: [
            {
                group: "Frontend",
                keys: [
                    "nextjs",
                    "react",
                    "vue",
                    "typescript",
                    "tanstackQuery",
                    "styledComponents",
                    "turborepo",
                ],
            },
            { group: "Backend", keys: ["nestjs", "nodejs", "socketio"] },
            { group: "Data", keys: ["mongodb"] },
            { group: "Infra", keys: ["docker", "awsEc2"] },
        ],
        screens: {
            desktop: {
                src: "/images/project/pmi/unisurvey-desktop.webp",
                width: 1440,
                height: 2600,
            },
            mobile: {
                src: "/images/project/pmi/unisurvey-mobile.webp",
                ...MOBILE_SIZE,
            },
        },
        gallery: [
            {
                src: "/images/project/pmi/unisurvey-preview1.gif",
                width: 600,
                height: 319,
            },
            {
                src: "/images/project/pmi/unisurvey-preview2.gif",
                width: 600,
                height: 319,
            },
        ],
        impact: [
            {
                value: 1,
                from: 15,
                suffix: "s",
                label: "전체 결과 다운로드",
                detail: "15초 → 1초",
            },
            {
                value: 6000,
                suffix: "+",
                label: "타임아웃을 해소한 응답 규모",
                detail: "응답 6,000건 이상 설문",
            },
            {
                value: 3,
                label: "통합한 커스텀 대시보드",
                detail: "Turborepo 공통 패키지로 흡수",
            },
            {
                value: 3,
                suffix: "명",
                label: "개발 리드",
                detail: "2년 차부터",
            },
        ],
        cases: [
            {
                title: "대용량 설문 결과 처리 — 다운로드 15초 → 1초",
                lead: '가공 비용을 "조회할 때 전체 응답"에서 "저장할 때 응답 1건"으로 옮겼습니다.',
                problem:
                    "응답 6,000건 이상 설문에서 결과 다운로드가 실패하고 대시보드가 뜨지 않았습니다. 응답 완료 시 원본만 저장하고 조회·다운로드할 때마다 전체 원본을 가공해, HTTP 요청 하나에서 파일까지 만들다 보니 응답 수에 비례해 느려지다 타임아웃이 났습니다.",
                solutions: [
                    {
                        label: "쓰기 시점 사전 가공",
                        text: "응답자가 설문을 완료하는 시점에 그 응답을 **조회·다운로드용 형태로 미리 가공해 저장**했습니다.",
                    },
                    {
                        label: "요청 · 통지 분리",
                        text: "파일 생성 요청과 완료 통지는 **socket.io로 분리**해 HTTP 요청 하나에 파일 생성이 묶이지 않게 했습니다.",
                    },
                ],
                visuals: [
                    {
                        type: "flow",
                        caption: "가공 비용을 조회 → 쓰기 시점으로 이동",
                        height: 300,
                        nodes: [
                            {
                                id: "submit",
                                label: "응답 제출",
                                sub: "응답자 1명",
                                x: 110,
                                y: 150,
                            },
                            {
                                id: "pre",
                                label: "사전 가공",
                                sub: "응답 1건 단위",
                                x: 370,
                                y: 150,
                                accent: true,
                            },
                            {
                                id: "store",
                                label: "MongoDB",
                                sub: "조회용 형태로 저장",
                                x: 630,
                                y: 150,
                            },
                            {
                                id: "read",
                                label: "대시보드 · 다운로드",
                                sub: "가공 없이 읽기",
                                x: 880,
                                y: 150,
                                accent: true,
                            },
                        ],
                        edges: [
                            { from: "submit", to: "pre", label: "쓰기" },
                            { from: "pre", to: "store" },
                            { from: "store", to: "read", label: "읽기" },
                        ],
                    },
                    {
                        type: "compare",
                        caption: "전체 결과 다운로드",
                        rows: [
                            {
                                label: "다운로드",
                                before: 15,
                                after: 1,
                                unit: "초",
                            },
                        ],
                    },
                ],
                results: [
                    "전체 결과 다운로드가 **15초에서 1초**로 줄었고, 대용량 설문의 대시보드도 정상 표시됩니다.",
                ],
            },
            {
                title: "결제 상태 불일치 해결 — MongoDB 트랜잭션",
                lead: "결제는 됐는데 상태가 바뀌지 않던 장애를 원자화로 해결했습니다.",
                problem:
                    "BootPay로 나이스페이 결제·다날 본인인증을 연동한 뒤, 결제는 됐는데 상태가 바뀌지 않아 사용자에게 결제 실패로 보이는 장애가 있었습니다. 결제 완료 시 여러 문서를 순차 갱신하는데 원자성이 없어 중간에 실패하면 일부만 반영됐습니다.",
                solutions: [
                    {
                        label: "세션 트랜잭션",
                        text: "결제 과정의 갱신을 **MongoDB 세션 트랜잭션**으로 묶어 모두 성공할 때만 커밋하도록 했습니다.",
                    },
                    {
                        label: "인프라 변경 없이 적용",
                        text: "다중 문서 트랜잭션에는 레플리카 셋이 필요한데, **Atlas 기본 3노드 구성**이라 인프라 변경 없이 적용했습니다.",
                    },
                ],
                results: [
                    "결제는 성공했는데 상태가 반영되지 않던 **불일치가 사라졌습니다**.",
                ],
            },
            {
                title: "설문 에디터 · 대시보드",
                lead: "리워드가 걸린 판정은 서버가, 렌더 비용은 보이는 만큼만.",
                solutions: [
                    {
                        label: "서버가 실행하는 설문 정의",
                        text: "응답 값에 따른 종료·문항 이동, 종료 지점별 리워드 차등, 응답 검증 규칙을 에디터에서 정의해 저장하고, **분기 판정은 서버**가 하도록 했습니다. 리워드가 걸린 경로라 클라이언트가 판정하면 안 되기 때문입니다.",
                    },
                    {
                        label: "저장 순서 결함 수정",
                        text: "드래그 재정렬 시 화면 목록 인덱스가 숨김 문항을 포함한 원본 배열에 적용되어 **저장 순서가 어긋나던 결함**의 원인을 찾아 수정했습니다.",
                    },
                    {
                        label: "대시보드 렌더링",
                        text: '필터 하나에 모든 문항 차트를 다시 계산·렌더하던 구조를 문항 단위 연산·가상 스크롤·뷰포트 진입 시 생성과 이탈 시 파기로 바꿔, 비용이 **"바뀐 문항 × 보이는 차트"에만 비례**하도록 했습니다.',
                    },
                ],
                results: [
                    "필터를 바꿔도 **바뀐 문항의 보이는 차트만** 다시 그립니다.",
                ],
            },
            {
                title: "Vue → Next.js 점진 전환 · 모노레포 통합",
                lead: "라우트 단위로, 서비스 중단 없이. 이 방식은 이후 인스티즈 PHP 전환의 원형이 되었습니다.",
                problem:
                    "Vue 2·3이 섞여 있고 고객사 커스텀마다 프로젝트를 복제하던 구조였습니다.",
                solutions: [
                    {
                        label: "라우트 단위 이관",
                        text: "리버스 프록시에서 경로별로 Vue와 Next.js 서버를 분기해 **라우트 단위로 서비스 중단 없이** 옮겼고, 문제 시 분기 규칙만 되돌려 복귀할 수 있게 했습니다.",
                    },
                    {
                        label: "모노레포 통합",
                        text: "공공기관 등 고객별 커스텀 대시보드 **3벌을 Turborepo 모노레포와 공통 패키지**로 흡수해, 고객사별 차이만 구현하도록 했습니다.",
                    },
                ],
                visuals: [
                    {
                        type: "flow",
                        caption:
                            "분기 규칙만 되돌리면 복귀 — 인스티즈 전환의 원형",
                        height: 360,
                        nodes: [
                            {
                                id: "user",
                                label: "사용자",
                                x: 100,
                                y: 180,
                            },
                            {
                                id: "proxy",
                                label: "리버스 프록시",
                                sub: "라우트 단위 분기",
                                x: 330,
                                y: 180,
                                accent: true,
                            },
                            {
                                id: "vue",
                                label: "Vue 2 · 3",
                                sub: "레거시",
                                x: 590,
                                y: 80,
                            },
                            {
                                id: "next",
                                label: "Next.js",
                                sub: "이관된 라우트",
                                x: 590,
                                y: 280,
                                accent: true,
                            },
                            {
                                id: "mono",
                                label: "Turborepo",
                                sub: "커스텀 대시보드 3벌 통합",
                                x: 860,
                                y: 280,
                            },
                        ],
                        edges: [
                            { from: "user", to: "proxy" },
                            { from: "proxy", to: "vue" },
                            { from: "proxy", to: "next" },
                            { from: "next", to: "mono", label: "공통 패키지" },
                        ],
                    },
                ],
                results: [
                    "서비스 중단 없이 **라우트 단위 전환**을 마쳤고, 고객사별 복제 프로젝트를 공통 패키지 하나로 흡수했습니다.",
                ],
            },
        ],
    },
];

export const getProjectDetail = (slug: string) =>
    projectDetails.find((project) => project.slug === slug);

/** 마지막 프로젝트 다음은 첫 프로젝트로 순환 */
export const getNextProject = (slug: string) => {
    const index = projectDetails.findIndex((project) => project.slug === slug);
    return projectDetails[(index + 1) % projectDetails.length];
};
