import type { AxiosInstance, AxiosRequestConfig } from "axios";
import type Params from "@base/Core/Params/params";
import { http } from "@base/Core/NetworkStructure/networking/networkService";

export default abstract class BaseApiService {
  protected abstract readonly endpoints: { index: string };
  constructor(protected readonly client: AxiosInstance = http) {}

  protected async request<T = unknown>(config: AxiosRequestConfig): Promise<T> {
    const response = await this.client.request<T>(config);
    return response.data;
  }

  index(params?: Params, signal?: AbortSignal) {
    return this.request({
      method: "GET",
      url: this.endpoints.index,
      params: params?.toMap(),
      signal,
    });
  }
}
