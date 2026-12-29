import { ref, shallowRef } from "vue";
import type Params from "@base/Core/Params/params";
import type { RecordId } from "@base/Data/ApiService/crudApiService";
import type { DataState } from "@base/Core/NetworkStructure/Resources/dataState/dataState";
import type CrudRepository from "@base/Domain/Repositories/crudRepository";
import BaseController from "./baseController";

export default abstract class CrudController<T> extends BaseController<T> {
  protected abstract override readonly repository: CrudRepository<T>;
  readonly itemState = shallowRef<DataState<T>>({ status: "initial" });
  readonly saving = ref(false);
  readonly saveFailed = ref(false);
  private detail?: AbortController;

  get total() {
    return this.repository.total;
  }

  async fetchOne(record: RecordId) {
    this.detail?.abort();
    const request = new AbortController();
    this.detail = request;
    this.itemState.value = { status: "loading" };
    this.saveFailed.value = false;
    try {
      const data = await this.repository.show(record, request.signal);
      if (!request.signal.aborted) this.itemState.value = { status: "success", data };
    } catch (error) {
      if (!request.signal.aborted) this.itemState.value = { status: "failed", error };
    } finally {
      if (request === this.detail) this.detail = undefined;
    }
  }

  override cancel() {
    super.cancel();
    this.detail?.abort();
    if (this.detail) this.itemState.value = { status: "initial" };
    this.detail = undefined;
  }

  private async mutate(operation: () => Promise<void>) {
    if (this.saving.value) return false;
    this.saving.value = true;
    this.saveFailed.value = false;
    try {
      await operation();
      return true;
    } catch {
      this.saveFailed.value = true;
      return false;
    } finally {
      this.saving.value = false;
    }
  }

  create(payload: Params) {
    return this.mutate(() => this.repository.create(payload));
  }
  update(record: RecordId, payload: Params) {
    return this.mutate(() => this.repository.update(record, payload));
  }
  delete(record: RecordId) {
    return this.mutate(() => this.repository.delete(record));
  }
}
