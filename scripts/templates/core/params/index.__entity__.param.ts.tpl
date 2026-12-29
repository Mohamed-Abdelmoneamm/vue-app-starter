import IndexParams from "@base/Core/Params/indexParams";
import type { __Name__Status } from "../enums/__entity__.enum";

export interface __Name__Filters {
  search: string;
  status: __Name__Status | "";
  page: number;
  per_page: number;
}

export class Index__Name__Param extends IndexParams {
  readonly status: __Name__Filters["status"];
  constructor(filters: __Name__Filters) {
    super(filters.search, filters.page, filters.per_page);
    this.status = filters.status;
  }

  override toMap() {
    return { ...super.toMap(), status: this.status || undefined };
  }
}
