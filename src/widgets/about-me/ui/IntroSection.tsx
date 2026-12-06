import { Reveal, ScrollFillText, CountUp, SectionHeading } from "./motion";

const STATEMENT =
    "서비스를 사용자 경험부터 운영 환경까지 하나의 흐름으로 바라봅니다. 프론트엔드·백엔드·인프라를 경험하며, 익숙한 방식에 머무르기보다 필요한 변화를 고민하고 실제 운영 환경에 안정적으로 적용해 왔습니다.";

const VALUES = [
    {
        label: "무중단 전환",
        desc: "Nginx 경로 분기와 세션 브리지로 재로그인 없이 화면 단위 전환, iChart 전면 이관",
    },
    {
        label: "결제 정합성",
        desc: "거래번호 UNIQUE·상태 조건부 갱신으로 지급 1회 보장, 결제 단위 락으로 중복 환불 차단",
    },
    {
        label: "프론트엔드 성능",
        desc: "실사용자 LCP 33%·INP 40% 개선, 공통 번들 43% 감소",
    },
    {
        label: "데이터 · 인프라",
        desc: "6,300만 건 집계 배치 43초 → 2초, EC2 6대 통합 모니터링 구축",
    },
];

const STATS = [
    { value: 5, suffix: "+", label: "Years Experience" },
    { value: 3, suffix: "", label: "Live Services" },
];

/** 스크롤에 따라 단어가 밝아지는 자기소개 스테이트먼트 + 가치관/스탯 */
export const IntroSection = () => {
    return (
        <section className="mx-auto w-full max-w-[1200px] px-6 py-28 md:px-10 md:py-40">
            <SectionHeading index="01" title="About" />

            <ScrollFillText
                text={STATEMENT}
                className="max-w-4xl text-2xl font-bold leading-snug text-white md:text-[2.6rem] md:leading-[1.35]"
            />

            <div className="mt-20 grid grid-cols-1 gap-12 md:mt-28 md:grid-cols-[1fr_1.2fr] md:gap-20">
                {/* 스탯 카운터 */}
                <div className="flex gap-12 md:flex-col md:gap-10">
                    {STATS.map((stat, i) => (
                        <Reveal key={stat.label} delay={i * 0.12}>
                            <p className="text-6xl font-black tracking-tight text-[#c9cbf8] md:text-7xl">
                                <CountUp
                                    value={stat.value}
                                    suffix={stat.suffix}
                                />
                            </p>
                            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                                {stat.label}
                            </p>
                        </Reveal>
                    ))}
                </div>

                {/* 가치관 카드 */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {VALUES.map((value, i) => (
                        <Reveal key={value.label} delay={i * 0.1}>
                            <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-[#c9cbf8]/60 hover:bg-[#c9cbf8]/[0.06]">
                                <p className="text-base font-bold text-white">
                                    {value.label}
                                </p>
                                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                                    {value.desc}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};
