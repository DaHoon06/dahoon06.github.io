import { motion, type Variants } from "framer-motion";
import type { CaseVisual, FlowNode } from "../../../model";
import { EASE_OUT } from "../../motion";

type FlowVisual = Extract<CaseVisual, { type: "flow" }>;

const NODE_H = 84;

/** 라벨 길이에 맞춘 노드 폭 (viewBox 단위) */
const nodeWidth = (node: FlowNode) => {
    const longest = Math.max(node.label.length, (node.sub?.length ?? 0) * 0.78);
    return Math.min(260, Math.max(150, longest * 17.5 + 36));
};

/** 두 노드 중심을 잇는 경로 — 높이가 다르면 S자 곡선으로 휜다 */
const edgePath = (a: FlowNode, b: FlowNode) => {
    if (Math.abs(a.y - b.y) < 1 || Math.abs(a.x - b.x) < 1) {
        return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
    }
    const mx = (a.x + b.x) / 2;
    return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
};

const nodeVariants: Variants = {
    hidden: { opacity: 0, y: 14 },
    show: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.6, ease: [...EASE_OUT] },
    }),
};

const pathVariants: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: (i: number) => ({
        pathLength: 1,
        opacity: 1,
        transition: {
            delay: 0.4 + i * 0.14,
            duration: 0.9,
            ease: [...EASE_OUT],
        },
    }),
};

const packetVariants: Variants = {
    hidden: { opacity: 0 },
    show: (i: number) => ({
        opacity: 1,
        transition: { delay: 1.2 + i * 0.14 },
    }),
};

/**
 * 아키텍처 흐름도.
 * 진입 시 노드가 떠오르고 → 연결선이 그려진 뒤 → 데이터 패킷이 선을 따라 계속 흐른다.
 */
export const FlowDiagram = ({ visual }: { visual: FlowVisual }) => {
    const byId = new Map(visual.nodes.map((node) => [node.id, node]));
    const edges = visual.edges.flatMap((edge) => {
        const from = byId.get(edge.from);
        const to = byId.get(edge.to);
        if (!from || !to) return [];
        const vertical = Math.abs(from.x - to.x) < 1;
        return [
            {
                ...edge,
                d: edgePath(from, to),
                labelX: vertical ? from.x + 16 : (from.x + to.x) / 2,
                labelY: vertical
                    ? (from.y + to.y) / 2 + 6
                    : (from.y + to.y) / 2 - 14,
                anchor: vertical ? "start" : "middle",
            },
        ];
    });

    return (
        <figure>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#101014] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <motion.svg
                    viewBox={`0 0 1000 ${visual.height}`}
                    className="block w-full min-w-[680px] md:min-w-0"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-15% 0px" }}
                    role="img"
                    aria-label={visual.caption}
                >
                    <defs>
                        <pattern
                            id="flow-dots"
                            width="24"
                            height="24"
                            patternUnits="userSpaceOnUse"
                        >
                            <circle
                                cx="1.5"
                                cy="1.5"
                                r="1"
                                className="fill-white/[0.07]"
                            />
                        </pattern>
                    </defs>
                    <rect
                        width="1000"
                        height={visual.height}
                        fill="url(#flow-dots)"
                    />

                    {edges.map((edge, i) => (
                        <g key={`${edge.from}-${edge.to}`}>
                            <motion.path
                                d={edge.d}
                                fill="none"
                                strokeWidth={1.5}
                                className="stroke-white/20"
                                variants={pathVariants}
                                custom={i}
                            />
                            <motion.circle
                                r={5}
                                className="fill-[var(--pj-accent)]"
                                variants={packetVariants}
                                custom={i}
                            >
                                <animateMotion
                                    dur={`${2.4 + (i % 3) * 0.4}s`}
                                    begin={`${(i * 0.35).toFixed(2)}s`}
                                    repeatCount="indefinite"
                                    path={edge.d}
                                />
                            </motion.circle>
                        </g>
                    ))}

                    {visual.nodes.map((node, i) => {
                        const width = nodeWidth(node);
                        return (
                            <motion.g
                                key={node.id}
                                variants={nodeVariants}
                                custom={i}
                            >
                                <rect
                                    x={node.x - width / 2}
                                    y={node.y - NODE_H / 2}
                                    width={width}
                                    height={NODE_H}
                                    rx={16}
                                    strokeWidth={1.2}
                                    className={
                                        node.accent
                                            ? "fill-[#16161c] stroke-[var(--pj-accent)]"
                                            : "fill-[#16161c] stroke-white/15"
                                    }
                                />
                                {node.accent && (
                                    <rect
                                        x={node.x - width / 2}
                                        y={node.y - NODE_H / 2}
                                        width={width}
                                        height={NODE_H}
                                        rx={16}
                                        className="fill-[var(--pj-accent)] opacity-[0.08]"
                                    />
                                )}
                                <text
                                    x={node.x}
                                    y={node.sub ? node.y - 4 : node.y + 8}
                                    textAnchor="middle"
                                    fontSize={22}
                                    fontWeight={800}
                                    className="fill-white"
                                >
                                    {node.label}
                                </text>
                                {node.sub && (
                                    <text
                                        x={node.x}
                                        y={node.y + 22}
                                        textAnchor="middle"
                                        fontSize={16}
                                        className="fill-zinc-400"
                                    >
                                        {node.sub}
                                    </text>
                                )}
                            </motion.g>
                        );
                    })}
                    {/* 연결선 라벨은 노드 위에 알약 형태로 올려 짧은 선에서도 가려지지 않게 한다 */}
                    {edges.map((edge, i) => {
                        if (!edge.label) return null;
                        const width = edge.label.length * 13 + 22;
                        const centerX =
                            edge.anchor === "start"
                                ? edge.labelX + width / 2 - 6
                                : edge.labelX;
                        return (
                            <motion.g
                                key={`label-${edge.from}-${edge.to}`}
                                variants={packetVariants}
                                custom={i}
                            >
                                <rect
                                    x={centerX - width / 2}
                                    y={edge.labelY - 17}
                                    width={width}
                                    height={26}
                                    rx={13}
                                    strokeWidth={1}
                                    className="fill-[#101014] stroke-white/15"
                                />
                                <text
                                    x={centerX}
                                    y={edge.labelY + 1}
                                    textAnchor="middle"
                                    fontSize={14}
                                    fontWeight={600}
                                    className="fill-zinc-300"
                                >
                                    {edge.label}
                                </text>
                            </motion.g>
                        );
                    })}
                </motion.svg>
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-zinc-500">
                <span>{visual.caption}</span>
                <span className="shrink-0 md:hidden">← 스와이프 →</span>
            </figcaption>
        </figure>
    );
};
