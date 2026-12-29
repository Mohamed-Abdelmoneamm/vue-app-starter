import { shallowRef } from "vue";
import type Params from "@base/Core/Params/params";
import type { DataState } from "@base/Core/NetworkStructure/Resources/dataState/dataState";
import type BaseRepository from "@base/Domain/Repositories/baseRepository";

export default abstract class BaseController<T> {
  protected abstract readonly repository: Pick<BaseRepository<T>, "index">;
  readonly listState = shallowRef<DataState<T[]>>({ status: "initial" });
  private current?: AbortController;

  async fetchList(params?: Params) {
    this.current?.abort();
    const request = new AbortController();
    this.current = request;
    this.listState.value = { status: "loading" };
    try {
      const data = await this.repository.index(params, request.signal);
      // Even a custom transport that ignores cancellation cannot overwrite newer results.
      if (!request.signal.aborted) {
        this.listState.value = data.length ? { status: "success", data } : { status: "empty" };
      }
    } catch (error) {
      if (!request.signal.aborted) this.listState.value = { status: "failed", error };
    } finally {
      if (this.current === request) this.current = undefined;
    }
  }

  cancel() {
    this.current?.abort();
    if (this.current) this.listState.value = { status: "initial" };
    this.current = undefined;
  }
}
