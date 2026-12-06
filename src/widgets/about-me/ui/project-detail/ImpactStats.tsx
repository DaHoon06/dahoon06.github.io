import { motion } from "framer-motion";
import type { ImpactStat } from "../../model";
import { CountUp, EASE_OUT, Reveal, SectionHeading } from "../motion";

/** 핵심 지표 — 줄어드는 값은 큰 수에서 내려오고, 늘어난 값은 0에서 차오른다 */
export const ImpactStats = ({ stats }: { stats: ImpactStat[] }) => (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-24 md:px-10 md:py-32">
        <SectionHeading
            index="01"
            title="Impact"
            sub="결과는 숫자로 남겼습니다. 측정할 수 있는 것부터 바꿨습니다."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.1} className="relative">
                    <div className="group relative h-full py-8 sm:pr-6 lg:py-10">
                        <span
                            aria-hidden
                            className="absolute inset-x-0 top-0 h-px bg-white/10 sm:right-6"
                        />
                        <motion.span
                            aria-hidden
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, margin: "-10% 0px" }}
                            transition={{
                                duration: 1.2,
                                delay: 0.2 + i * 0.12,
                                ease: [...EASE_OUT],
                            }}
                            className="absolute left-0 top-0 h-[2px] w-16 origin-left bg-[var(--pj-accent)] transition-[width] duration-500 group-hover:w-[calc(100%_-_1.5rem)]"
                        />
                        <p className="text-5xl font-black tracking-tight text-[var(--pj-accent)] md:text-6xl">
                            <CountUp
                                value={stat.value}
                                from={stat.from}
                                prefix={stat.prefix}
                                suffix={stat.suffix}
                            />
                        </p>
                        <p className="mt-5 text-base font-bold text-white">
                            {stat.label}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                            {stat.detail}
                        </p>
                    </div>
                </Reveal>
            ))}
        </div>
    </section>
);
