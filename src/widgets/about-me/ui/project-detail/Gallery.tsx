import Image from "next/image";
import type { ProjectScreen } from "../../model";
import { Reveal } from "../motion";

/** 기능 동작 미리보기(GIF) 그리드 */
export const Gallery = ({
    items,
    name,
}: {
    items: ProjectScreen[];
    name: string;
}) => (
    <section className="mx-auto w-full max-w-[1200px] px-6 pb-8 md:px-10">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {items.map((item, i) => (
                <Reveal key={item.src} delay={i * 0.12}>
                    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#141419]">
                        <Image
                            src={item.src}
                            width={item.width}
                            height={item.height}
                            alt={`${name} 기능 미리보기 ${i + 1}`}
                            unoptimized
                            className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                    </div>
                </Reveal>
            ))}
        </div>
    </section>
);
