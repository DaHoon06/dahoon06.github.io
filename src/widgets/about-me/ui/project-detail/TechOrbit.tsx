import { motion, useReducedMotion } from "framer-motion";
import type { TechKey } from "../../config/tech-stack";
import { EASE_OUT } from "../motion";
import { TechIcon } from "../TechIcon";

interface Ring {
    items: TechKey[];
    /** 중심에서의 반지름 (컨테이너 대비 %) */
    radius: number;
    duration: number;
    direction: 1 | -1;
}

/**
 * 기술 로고가 두 겹의 궤도를 서로 반대 방향으로 도는 히어로 비주얼 (모노톤).
 * 궤도가 돌아도 로고는 역회전으로 늘 똑바로 서 있다.
 */
export const TechOrbit = ({ techs }: { techs: TechKey[] }) => {
    const reduceMotion = useReducedMotion();

    const rings: Ring[] = [
        { items: techs.slice(0, 6), radius: 27, duration: 36, direction: 1 },
        { items: techs.slice(6, 18), radius: 45, duration: 64, direction: -1 },
    ];

    return (
        <div aria-hidden className="relative aspect-square w-full select-none">
            {/* 코어 */}
            <div className="absolute inset-[34%] rounded-full bg-white opacity-[0.07] blur-3xl" />
            <motion.div
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.9, duration: 1, ease: [...EASE_OUT] }}
                className="absolute inset-[39%] flex flex-col items-center justify-center rounded-full border border-white/25 bg-[#161616]/80"
            >
                <span className="text-3xl font-bold text-white md:text-4xl">
                    {techs.length}
                </span>
                <span className="text-[9px] tracking-[0.3em] text-zinc-500">
                    STACKS
                </span>
            </motion.div>

            {rings.map((ring, r) => (
                <div key={r} className="absolute inset-0">
                    <div
                        className="absolute rounded-full border border-dashed border-white/10"
                        style={{ inset: `${50 - ring.radius}%` }}
                    />
                    <motion.div
                        className="absolute inset-0"
                        animate={
                            reduceMotion
                                ? undefined
                                : { rotate: 360 * ring.direction }
                        }
                        transition={{
                            duration: ring.duration,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    >
                        {ring.items.map((tech, i) => {
                            // 서버(Node)와 브라우저의 삼각함수 부동소수 끝자리가 달라 하이드레이션이 어긋나므로 반올림한다
                            const angle =
                                (i / ring.items.length) * Math.PI * 2 -
                                Math.PI / 2;
                            return (
                                <div
                                    key={tech}
                                    className="absolute -translate-x-1/2 -translate-y-1/2"
                                    style={{
                                        left: `${(50 + Math.cos(angle) * ring.radius).toFixed(3)}%`,
                                        top: `${(50 + Math.sin(angle) * ring.radius).toFixed(3)}%`,
                                    }}
                                >
                                    <motion.div
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{
                                            delay: 1.1 + (r * 6 + i) * 0.05,
                                            type: "spring",
                                            stiffness: 260,
                                            damping: 18,
                                        }}
                                    >
                                        <motion.div
                                            animate={
                                                reduceMotion
                                                    ? undefined
                                                    : {
                                                          rotate:
                                                              -360 *
                                                              ring.direction,
                                                      }
                                            }
                                            transition={{
                                                duration: ring.duration,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }}
                                            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#1e1e1e]/90 text-zinc-200 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur md:h-14 md:w-14"
                                        >
                                            <TechIcon
                                                tech={tech}
                                                size={22}
                                                colored={false}
                                            />
                                        </motion.div>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            ))}
        </div>
    );
};
