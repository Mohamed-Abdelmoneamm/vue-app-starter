import type Params from "@base/Core/Params/params";
import type CrudApiService from "@base/Data/ApiService/crudApiService";
import type { RecordId } from "@base/Data/ApiService/crudApiService";
import BaseRepository from "./baseRepository";

export default abstract class CrudRepository<T> extends BaseRepository<T> {
  protected abstract override readonly api: CrudApiService;
  total = 0;

  override async index(params?: Params, signal?: AbortSignal) {
    const response = await this.api.index(params, signal);
    const rows = this.rows(response).map((row) => this.fromJson(row));
    const meta =
      response && typeof response === "object" && "meta" in response ? response.meta : null;
    const total = meta && typeof meta === "object" && "total" in meta ? meta.total : undefined;
    if (!signal?.aborted) this.total = typeof total === "number" ? total : rows.length;
    return rows;
  }

  async show(record: RecordId, signal?: AbortSignal) {
    const response = await this.api.show(record, signal);
    return this.fromJson(
      response && typeof response === "object" && "data" in response ? response.data : response,
    );
  }

  async create(payload: Params) {
    await this.api.create(payload);
  }
  async update(record: RecordId, payload: Params) {
    await this.api.update(record, payload);
  }
  async delete(record: RecordId) {
    await this.api.delete(record);
  }
}
