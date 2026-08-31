/**
 * Anomaly Vision exporter for Computer Vision AI platform.
 * Production module focused on auroc optimization.
 */
import type { VisionModel, Detection, BoundingBox, ModelMetrics, Dataset } from "@/shared/types";

export type AnomalyVisionExporterConfig = {
  minConfidence: number;
  iouThreshold: number;
  maxDetections: number;
  inputSize: number;
  batchSize: number;
};

export const defaultAnomalyVisionExporterConfig: AnomalyVisionExporterConfig = {
  minConfidence: 0.25,
  iouThreshold: 0.45,
  maxDetections: 100,
  inputSize: 640,
  batchSize: 8,
};

export function validateAnomalyVisionExporterModel(model: Partial<VisionModel>): string[] {
  const errors: string[] = [];
  if (!model.name || model.name.trim().length < 3) errors.push("name_required");
  if (!model.architecture) errors.push("architecture_required");
  if (!model.datasetId) errors.push("dataset_required");
  return errors;
}

export function scoreAnomalyVisionExporter(metrics: ModelMetrics): number {
  const v = metrics.mAP ?? metrics.accuracy ?? metrics.iou ?? metrics.f1 ?? 0;
  return v;
}

export function isAnomalyVisionExporterProductionReady(model: VisionModel, minScore = 0.5): boolean {
  if (model.status !== "ready" && model.status !== "deployed") return false;
  return scoreAnomalyVisionExporter(model.metrics) >= minScore;
}

export function filterAnomalyVisionExporterDetections(dets: Detection[], minConf: number): Detection[] {
  return dets.filter((d) => d.confidence >= minConf).sort((a, b) => b.confidence - a.confidence);
}

export function summarizeAnomalyVisionExporter(model: VisionModel, dets: Detection[]): Record<string, unknown> {
  return {
    modelId: model.id,
    domain: "anomaly_vision",
    metric: "auroc",
    status: model.status,
    score: scoreAnomalyVisionExporter(model.metrics),
    detectionCount: dets.length,
    avgConfidence: dets.length ? dets.reduce((s, d) => s + d.confidence, 0) / dets.length : 0,
    updatedAt: new Date().toISOString(),
  };
}

export function recommendAnomalyVisionExporterThreshold(dets: Detection[], targetPrecision = 0.9): number {
  if (dets.length === 0) return 0.5;
  const sorted = [...dets].sort((a, b) => b.confidence - a.confidence);
  // Heuristic: pick confidence at targetPrecision fraction of detections
  const idx = Math.min(sorted.length - 1, Math.floor(sorted.length * (1 - targetPrecision)));
  return sorted[idx]?.confidence ?? 0.5;
}

export function estimateAnomalyVisionExporterLatency(imageCount: number, latencyMs: number): number {
  return imageCount * latencyMs;
}

export function selectAnomalyVisionExporterBestModel(models: VisionModel[]): VisionModel | null {
  let best: VisionModel | null = null;
  let bestScore = -1;
  for (const m of models) {
    const s = scoreAnomalyVisionExporter(m.metrics);
    if (s > bestScore) { bestScore = s; best = m; }
  }
  return best;
}

export function datasetSuitableForAnomalyVisionExporter(ds: Dataset): boolean {
  return ds.status === "ready" && ds.imageCount >= 100 && ds.classes.length > 0;
}
