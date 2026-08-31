
import { type FC } from "react";
import { cn } from "../utils";
import { formatPercent, formatLatency, formatMAP } from "../utils";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card } from "./Card";

export interface ConfusionMatrix03Props {
  data: Record<string, unknown>;
  onAction?: (id: string) => void;
  onSelect?: (id: string) => void;
  selected?: boolean;
  compact?: boolean;
  className?: string;
}

export const ConfusionMatrix03: FC<ConfusionMatrix03Props> = ({ data, onAction, onSelect, selected = false, compact = false, className }) => {
  const id = String(data.id ?? "unknown");
  return (
    <Card className={cn("transition-all cursor-pointer hover:shadow-md", selected && "ring-2 ring-brand-500", className)} onClick={() => onSelect?.(id)} padding={!compact}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-900 truncate">{String(data.name ?? data.title ?? id)}</p>
          <p className="mt-0.5 text-xs text-slate-500">{String(data.status ?? data.taskType ?? data.architecture ?? "")}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          {data.mAP != null && <span className="text-sm font-semibold text-brand-600">{formatMAP(Number(data.mAP))}</span>}
          {data.latencyMs != null && <span className="text-xs text-slate-500">{formatLatency(Number(data.latencyMs))}</span>}
          {data.status != null && (
            <Badge variant={data.status === "ready" || data.status === "deployed" ? "success" : data.status === "training" || data.status === "processing" ? "warning" : data.status === "failed" || data.status === "error" ? "danger" : "default"}>
              {String(data.status)}
            </Badge>
          )}
        </div>
      </div>
      {!compact && (
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-slate-400">{String(data.createdAt ?? data.imageCount ?? "")}</span>
          {onAction && <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); onAction(id); }}>Open</Button>}
        </div>
      )}
    </Card>
  );
};
export default ConfusionMatrix03;
