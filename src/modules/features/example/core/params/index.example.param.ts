import IndexParams from "@base/Core/Params/indexParams";
import type { ExampleStatus } from "../enums/example.enum";

export interface ExampleFilters {
  search: string;
  status: ExampleStatus | "";
  page: number;
  per_page: number;
}

export class IndexExampleParam extends IndexParams {
  readonly status: ExampleFilters["status"];
  constructor(filters: ExampleFilters) {
    super(filters.search, filters.page, filters.per_page);
    this.status = filters.status;
  }

  override toMap() {
    return { ...super.toMap(), status: this.status || undefined };
  }
}
