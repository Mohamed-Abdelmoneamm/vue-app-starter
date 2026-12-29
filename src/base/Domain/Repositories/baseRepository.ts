import type BaseApiService from "@base/Data/ApiService/baseApiService";
import type Params from "@base/Core/Params/params";

export default abstract class BaseRepository<T> {
  protected abstract readonly api: Pick<BaseApiService, "index">;
  protected abstract fromJson(value: unknown): T;

  protected rows(response: unknown): unknown[] {
    if (Array.isArray(response)) return response;
    if (
      response &&
      typeof response === "object" &&
      "data" in response &&
      Array.isArray(response.data)
    ) {
      return response.data;
    }
    throw new TypeError("Expected an array or an object containing a data array");
  }

  async index(params?: Params, signal?: AbortSignal): Promise<T[]> {
    const response = await this.api.index(params, signal);
    return this.rows(response).map((row) => this.fromJson(row));
  }
}
