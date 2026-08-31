import { Card, Button } from "@/shared/ui";

export function AnnotationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Annotations</h1>
          <p className="text-sm text-slate-500">Computer vision annotations management for AI systems.</p>
        </div>
        <Button>New</Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} title={`Annotations ${i}`} description="Vision AI platform controls.">
            <p className="text-sm text-slate-600">Production annotations workflows for detection, classification, and segmentation models.</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
