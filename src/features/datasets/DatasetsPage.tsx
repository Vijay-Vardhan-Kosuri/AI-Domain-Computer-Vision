import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, Button, Input, Badge, Spinner } from "@/shared/ui";
import { formatRelative } from "@/shared/utils";
import { fetchDatasets } from "@/services/datasetsService";

export function DatasetsPage() {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["datasets", search],
    queryFn: () => fetchDatasets({ search: search || undefined, pageSize: 50 }),
  });
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Datasets</h1>
          <p className="text-sm text-slate-500">Manage vision datasets for detection, classification, and segmentation.</p>
        </div>
        <Button>New Dataset</Button>
      </div>
      <div className="max-w-sm"><Input placeholder="Search datasets..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      {isLoading ? <div className="flex justify-center py-20"><Spinner className="h-8 w-8" /></div> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(data?.data ?? []).map((d) => (
            <Card key={d.id} className="transition hover:shadow-md hover:border-brand-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold">{d.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{d.description}</p>
                </div>
                <Badge variant={d.status === "ready" ? "success" : d.status === "processing" ? "warning" : "default"}>{d.status}</Badge>
              </div>
              <p className="mt-3 text-xs text-slate-500">{d.imageCount.toLocaleString()} images · {d.taskType}</p>
              <p className="text-xs text-slate-400">{formatRelative(d.updatedAt)} · {d.format}</p>
              <div className="mt-3 flex flex-wrap gap-1">{d.classes.slice(0, 4).map((c) => <Badge key={c}>{c}</Badge>)}</div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
