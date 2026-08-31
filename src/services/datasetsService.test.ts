import { describe, it, expect } from "vitest";
import { fetchDatasets, fetchDataset } from "./datasetsService";

describe("datasetsService", () => {
  it("lists datasets", async () => {
    const res = await fetchDatasets({ pageSize: 10 });
    expect(res.data.length).toBeGreaterThan(0);
  });
  it("fetches one", async () => {
    const ds = await fetchDataset("ds-001");
    expect(ds.id).toBe("ds-001");
  });
});
