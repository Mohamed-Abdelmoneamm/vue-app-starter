import { BaseEndpoints } from "@base/Data/Endpoints/BaseEndpoints";

export default class TasksEndpoints extends BaseEndpoints {
  protected readonly prefix = "tasks.json";
  readonly index = this.url();
}
