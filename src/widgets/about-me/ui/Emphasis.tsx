import { Fragment } from "react";

const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`)/g;

/**
 * 데이터 문장 안의 `**강조**`와 `` `코드` ``를 하이라이트로 그린다.
 * 강조 색은 상위에서 주입한 `--pj-accent` (없으면 포트폴리오 기본 악센트)를 따른다.
 */
export const Emphasis = ({ text }: { text: string }) => (
    <>
        {text.split(TOKEN).map((part, i) => {
            if (part.startsWith("**") && part.endsWith("**")) {
                return (
                    <strong
                        key={i}
                        className="font-semibold text-[var(--pj-accent,#c9cbf8)]"
                    >
                        {part.slice(2, -2)}
                    </strong>
                );
            }
            if (part.startsWith("`") && part.endsWith("`")) {
                return (
                    <code
                        key={i}
                        className="rounded-md bg-white/[0.08] px-1.5 py-0.5 font-mono text-[0.85em] text-zinc-200"
                    >
                        {part.slice(1, -1)}
                    </code>
                );
            }
            return <Fragment key={i}>{part}</Fragment>;
        })}
    </>
);
