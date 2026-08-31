import type { Dataset, PaginatedResponse, ListQueryParams } from "@/shared/types";
import { mockDatasets } from "@/mocks/datasets";

export async function fetchDatasets(params?: ListQueryParams): Promise<PaginatedResponse<Dataset>> {
  let data = [...mockDatasets];
  if (params?.search) {
    const q = params.search.toLowerCase();
    data = data.filter((d) => d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q));
  }
  if (params?.status) data = data.filter((d) => d.status === params.status);
  data.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? 20;
  const start = (page - 1) * pageSize;
  return {
    data: data.slice(start, start + pageSize), page, pageSize, totalItems: data.length,
    totalPages: Math.ceil(data.length / pageSize) || 1,
    hasNext: start + pageSize < data.length, hasPrev: page > 1,
  };
}

export async function fetchDataset(id: string): Promise<Dataset> {
  const ds = mockDatasets.find((d) => d.id === id);
  if (!ds) throw new Error("Dataset not found");
  return ds;
}
