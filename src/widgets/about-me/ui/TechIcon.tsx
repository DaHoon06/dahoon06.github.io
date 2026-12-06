import cn from "@shared/lib/cn";
import { TECH, type TechKey } from "../config/tech-stack";

interface TechIconProps {
    tech: TechKey;
    size: number;
    className?: string;
    /** false면 브랜드 컬러 대신 currentColor를 따른다 */
    colored?: boolean;
}

/** 기술 로고 — 로고가 없는 도구는 이니셜 모노그램으로 대체한다 */
export const TechIcon = ({
    tech,
    size,
    className,
    colored = true,
}: TechIconProps) => {
    const { Icon, color, label } = TECH[tech];
    const tint = colored ? { color } : undefined;

    if (!Icon) {
        return (
            <span
                aria-hidden
                style={{
                    ...tint,
                    width: size,
                    height: size,
                    fontSize: size * 0.55,
                }}
                className={cn(
                    "inline-flex shrink-0 items-center justify-center rounded-[22%] border-2 border-current font-black leading-none",
                    className
                )}
            >
                {label.slice(0, 1)}
            </span>
        );
    }

    return (
        <Icon
            aria-hidden
            size={size}
            style={tint}
            className={cn("shrink-0", className)}
        />
    );
};
