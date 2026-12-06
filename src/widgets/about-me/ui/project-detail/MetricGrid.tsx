import { motion } from "framer-motion";
import type { ImpactStat } from "../../model";
import { CountUp, EASE_OUT, Reveal } from "../motion";

/** 핵심 지표 — 줄어든 값은 큰 수에서 내려오고, 늘어난 값은 0에서 차오른다 */
export const MetricGrid = ({ metrics }: { metrics: ImpactStat[] }) => (
    <Reveal>
        <ul className="my-16 grid grid-cols-1 gap-px overflow-hidden bg-white/10 py-px sm:grid-cols-2 md:my-24 lg:grid-cols-4">
            {metrics.map((metric, i) => (
                <li
                    key={metric.label}
                    className="group relative bg-[#161616] py-8 sm:px-6"
                >
                    <motion.span
                        aria-hidden
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: "-10% 0px" }}
                        transition={{
                            duration: 1.1,
                            delay: 0.2 + i * 0.12,
                            ease: [...EASE_OUT],
                        }}
                        className="absolute left-0 top-0 h-[2px] w-12 origin-left bg-white transition-[width] duration-500 group-hover:w-full sm:left-6 sm:group-hover:w-[calc(100%_-_3rem)]"
                    />
                    <p className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                        <CountUp
                            value={metric.value}
                            from={metric.from}
                            prefix={metric.prefix}
                            suffix={metric.suffix}
                        />
                    </p>
                    <p className="mt-3 text-sm text-zinc-300">{metric.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                        {metric.detail}
                    </p>
                </li>
            ))}
        </ul>
    </Reveal>
);
