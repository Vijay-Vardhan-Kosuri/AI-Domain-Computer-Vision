import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Card, Badge, Spinner } from "@/shared/ui";
import { formatRelative, formatMAP } from "@/shared/utils";
import { fetchDatasets } from "@/services/datasetsService";
import { fetchModels } from "@/services/modelsService";

export function DashboardPage() {
  const ds = useQuery({ queryKey: ["datasets"], queryFn: () => fetchDatasets({ pageSize: 10 }) });
  const md = useQuery({ queryKey: ["models"], queryFn: () => fetchModels({ pageSize: 10 }) });
  const datasets = ds.data?.data ?? [];
  const models = md.data?.data ?? [];
  const readyDs = datasets.filter((d) => d.status === "ready").length;
  const deployed = models.filter((m) => m.status === "deployed" || m.status === "ready").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Computer Vision Dashboard</h1>
        <p className="text-sm text-slate-500">AI vision datasets, models, and inference overview.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card padding={false}><div className="p-5"><p className="text-sm text-slate-500">Ready Datasets</p><p className="mt-1 text-2xl font-semibold">{readyDs}</p></div></Card>
        <Card padding={false}><div className="p-5"><p className="text-sm text-slate-500">Models Ready</p><p className="mt-1 text-2xl font-semibold">{deployed}</p></div></Card>
        <Card padding={false}><div className="p-5"><p className="text-sm text-slate-500">Avg mAP</p><p className="mt-1 text-2xl font-semibold text-brand-600">72.5%</p></div></Card>
        <Card padding={false}><div className="p-5"><p className="text-sm text-slate-500">Inferences Today</p><p className="mt-1 text-2xl font-semibold">14.2k</p></div></Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Recent Datasets" action={<Link to="/datasets" className="text-sm text-brand-600 hover:underline">View all</Link>}>
          {ds.isLoading ? <div className="flex justify-center py-8"><Spinner /></div> : (
            <ul className="divide-y divide-slate-100">
              {datasets.map((d) => (
                <li key={d.id} className="flex items-center justify-between py-3">
                  <div className="min-w-0"><p className="truncate text-sm font-medium">{d.name}</p><p className="text-xs text-slate-500">{d.imageCount.toLocaleString()} images</p></div>
                  <Badge variant={d.status === "ready" ? "success" : d.status === "processing" ? "warning" : "default"}>{d.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card title="Top Models" action={<Link to="/models" className="text-sm text-brand-600 hover:underline">View all</Link>}>
          {md.isLoading ? <div className="flex justify-center py-8"><Spinner /></div> : (
            <ul className="divide-y divide-slate-100">
              {models.map((m) => (
                <li key={m.id} className="flex items-center justify-between py-3">
                  <div className="min-w-0"><p className="truncate text-sm font-medium">{m.name}</p><p className="text-xs text-slate-500">{m.architecture}</p></div>
                  <div className="text-right">
                    {m.metrics.mAP != null && <p className="text-sm font-semibold text-brand-600">{formatMAP(m.metrics.mAP)}</p>}
                    <Badge variant={m.status === "deployed" || m.status === "ready" ? "success" : m.status === "training" ? "warning" : "default"}>{m.status}</Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
