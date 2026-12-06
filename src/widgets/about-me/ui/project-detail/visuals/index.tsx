import type { CaseVisual } from "../../../model";
import { CacheTimeline } from "./CacheTimeline";
import { CauseTable } from "./CauseTable";
import { CompareBars } from "./CompareBars";
import { FlowDiagram } from "./FlowDiagram";

/** 케이스 데이터의 visual 타입에 맞는 시각화를 고른다 */
export const CaseVisualView = ({ visual }: { visual: CaseVisual }) => {
    switch (visual.type) {
        case "flow":
            return <FlowDiagram visual={visual} />;
        case "compare":
            return <CompareBars visual={visual} />;
        case "table":
            return <CauseTable visual={visual} />;
        case "cache-timeline":
            return <CacheTimeline visual={visual} />;
    }
};
