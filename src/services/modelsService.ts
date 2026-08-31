import type { VisionModel, PaginatedResponse, ListQueryParams } from "@/shared/types";
import { mockModels } from "@/mocks/models";

export async function fetchModels(params?: ListQueryParams): Promise<PaginatedResponse<VisionModel>> {
  let data = [...mockModels];
  if (params?.search) {
    const q = params.search.toLowerCase();
    data = data.filter((m) => m.name.toLowerCase().includes(q) || m.architecture.toLowerCase().includes(q));
  }
  if (params?.status) data = data.filter((m) => m.status === params.status);
  data.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? 20;
  const start = (page - 1) * pageSize;
  return {
    data: data.slice(start, start + pageSize), page, pageSize, totalItems: data.length,
    totalPages: Math.ceil(data.length / pageSize) || 1,
    hasNext: start + pageSize < data.length, hasPrev: page > 1,
  };
}
