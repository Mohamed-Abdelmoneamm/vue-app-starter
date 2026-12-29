import { BaseEndpoints } from "@base/Data/Endpoints/BaseEndpoints";

export default class __Name__Endpoints extends BaseEndpoints {
  protected readonly prefix = "__slug__";
  readonly index = this.url();
  readonly store = this.url();
  show(id: number) {
    return this.url(String(id));
  }
  update(id: number) {
    return this.url(String(id));
  }
  delete(id: number) {
    return this.url(String(id));
  }
}
