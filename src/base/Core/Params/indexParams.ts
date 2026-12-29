import type Params from "./params";

export default class IndexParams implements Params {
  constructor(
    readonly search = "",
    readonly page = 1,
    readonly perPage = 20,
  ) {}

  toMap() {
    return { search: this.search.trim(), page: this.page, per_page: this.perPage };
  }
}
