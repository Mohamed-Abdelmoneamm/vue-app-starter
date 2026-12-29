import type Params from "@base/Core/Params/params";
import BaseApiService from "./baseApiService";

export interface RecordId extends Params {
  readonly id: number;
}

export default abstract class CrudApiService extends BaseApiService {
  protected abstract override readonly endpoints: {
    index: string;
    show(id: number): string;
    store: string;
    update(id: number): string;
    delete(id: number): string;
  };

  show(record: RecordId, signal?: AbortSignal) {
    return this.request({ method: "GET", url: this.endpoints.show(record.id), signal });
  }

  create(payload: Params) {
    return this.request({ method: "POST", url: this.endpoints.store, data: payload.toMap() });
  }

  update(record: RecordId, payload: Params) {
    return this.request({
      method: "PUT",
      url: this.endpoints.update(record.id),
      data: payload.toMap(),
    });
  }

  delete(record: RecordId) {
    return this.request({ method: "DELETE", url: this.endpoints.delete(record.id) });
  }
}
