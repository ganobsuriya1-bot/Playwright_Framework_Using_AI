import { expect } from "@playwright/test";
import { join } from "node:path";
import { DataProvider } from "../../utils/DataReader";

export function readApiSchema(fileName: string) {
  return DataProvider.readJson(join(process.cwd(), "api", "schemas", fileName));
}

export function expectIdsSorted(ids: number[], order: "asc" | "desc"): void {
  const sortedIds = [...ids].sort((first, second) =>
    order === "asc" ? first - second : second - first,
  );

  expect(ids, `Expected IDs to be in ${order}ending order`).toEqual(sortedIds);
}
