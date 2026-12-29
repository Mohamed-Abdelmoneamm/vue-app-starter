import IndexParams from "@base/Core/Params/indexParams";
import type { ExampleStatus } from "../enums/example.enum";

export interface ExampleFilters {
  search: string;
  status: ExampleStatus | "";
  page: number;
  per_page: number;
  recent?: number;
}

export class IndexExampleParam extends IndexParams {
  readonly status: ExampleFilters["status"];
  readonly recent?: number;
  constructor(filters: ExampleFilters) {
    super(filters.search, filters.page, filters.per_page);
    this.status = filters.status;
    this.recent = filters.recent;
  }

  override toMap() {
    return { ...super.toMap(), status: this.status || undefined, recent: this.recent };
  }
}
