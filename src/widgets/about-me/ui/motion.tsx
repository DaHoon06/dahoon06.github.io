import { ReactNode, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, type Variants } from "framer-motion";

/** 포트폴리오 공통 이징 — 빠르게 치고 부드럽게 감속 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
    children: ReactNode;
    className?: string;
    /** 등장 지연 (초) */
    delay?: number;
    /** 시작 y 오프셋 (px) */
    y?: number;
}

/** 뷰포트 진입 시 아래에서 살짝 떠오르는 공용 리빌 래퍼 */
export const Reveal = ({
    children,
    className,
    delay = 0,
    y = 24,
}: RevealProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-10% 0px" });

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
            transition={{ duration: 0.8, delay, ease: EASE_OUT }}
        >
            {children}
        </motion.div>
    );
};

interface CountUpProps {
    value: number;
    /** 시작값 — 43→2처럼 줄어드는 지표는 큰 값에서 내려온다 */
    from?: number;
    prefix?: string;
    suffix?: string;
    className?: string;
}

/** 뷰포트 진입 시 시작값(기본 0)에서 목표값까지 세는 카운터 */
export const CountUp = ({
    value,
    from = 0,
    prefix = "",
    suffix = "",
    className,
}: CountUpProps) => {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-10% 0px" });
    const [display, setDisplay] = useState(from);

    useEffect(() => {
        if (!inView) return;
        const controls = animate(from, value, {
            duration: 1.6,
            ease: EASE_OUT,
            onUpdate: (v) => setDisplay(Math.round(v)),
        });
        return () => controls.stop();
    }, [inView, from, value]);

    return (
        <span ref={ref} className={className}>
            {prefix}
            {display.toLocaleString()}
            {suffix}
        </span>
    );
};

const lineVariants = (delay: number): Variants => ({
    hidden: {},
    show: {
        transition: { staggerChildren: 0.035, delayChildren: delay },
    },
});

const charVariants: Variants = {
    hidden: { y: "115%", rotate: 4 },
    show: {
        y: "0%",
        rotate: 0,
        transition: { duration: 1, ease: [...EASE_OUT] },
    },
};

/** 한 줄을 글자 단위로 쪼개 아래에서 차오르듯 등장시키는 키네틱 타이포 라인 */
export const KineticLine = ({
    text,
    delay,
    className,
}: {
    text: string;
    delay: number;
    className?: string;
}) => (
    <motion.span
        aria-label={text}
        className="block overflow-hidden pb-[0.08em]"
        variants={lineVariants(delay)}
        initial="hidden"
        animate="show"
    >
        {text.split("").map((char, i) => (
            <motion.span
                key={i}
                aria-hidden
                variants={charVariants}
                className={`inline-block will-change-transform ${className ?? ""}`}
            >
                {char === " " ? " " : char}
            </motion.span>
        ))}
    </motion.span>
);
