/**
 * 상세 페이지 진입 커튼.
 * 프로젝트 악센트 컬러 패널이 이름을 띄웠다가 위로 걷히며 본문을 드러낸다.
 * 프로젝트를 옮겨 다닐 때마다 다시 마운트되어 매번 재생된다.
 */
export const PageCurtain = ({ label }: { label: string }) => (
    <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-[var(--pj-accent)] [animation:pf-curtain_1.35s_cubic-bezier(0.76,0,0.24,1)_both] motion-reduce:hidden"
    >
        <span className="text-[clamp(2.75rem,11vw,8rem)] font-black tracking-tight text-[#08080b] [animation:pf-curtain-label_1.35s_ease_both]">
            {label}
        </span>
    </div>
);
