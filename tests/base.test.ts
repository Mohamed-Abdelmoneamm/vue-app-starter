import { describe, expect, it, vi } from "vitest";
import axios from "axios";
import IndexParams from "@base/Core/Params/indexParams";
import BaseApiService from "@base/Data/ApiService/baseApiService";
import BaseController from "@base/Presentation/Controller/baseController";
import BaseRepository from "@base/Domain/Repositories/baseRepository";
import { routes } from "@/router/routes";

class ExampleRepository extends BaseRepository<string> {
  protected api = { index: async (): Promise<unknown> => this.response };
  constructor(private response: unknown) {
    super();
  }
  protected fromJson(row: unknown) {
    if (typeof row !== "string") throw new TypeError("Expected string");
    return row.toUpperCase();
  }
}

class ExampleController extends BaseController<string> {
  constructor(protected repository: Pick<ExampleRepository, "index">) {
    super();
  }
}

describe("API and repository", () => {
  it("sends normalized search and pagination through Axios", async () => {
    const adapter = vi.fn(async () => ({
      data: ["one"],
      status: 200,
      statusText: "OK",
      headers: {},
      config: { headers: new axios.AxiosHeaders() },
    }));
    class ExampleApi extends BaseApiService {
      protected endpoints = { index: "items" };
    }
    const api = new ExampleApi(axios.create({ adapter }));
    expect(await api.index(new IndexParams("  tea  ", 2, 10))).toEqual(["one"]);
    expect(adapter).toHaveBeenCalledWith(
      expect.objectContaining({
        method: "get",
        url: "items",
        params: { page: 2, per_page: 10, search: "tea" },
      }),
    );
  });
  it("maps arrays and data envelopes", async () => {
    expect(await new ExampleRepository(["a"]).index()).toEqual(["A"]);
    expect(await new ExampleRepository({ data: ["b"] }).index()).toEqual(["B"]);
  });
  it("rejects invalid envelopes and malformed rows", async () => {
    await expect(new ExampleRepository({ data: null }).index()).rejects.toThrow(TypeError);
    await expect(new ExampleRepository([42]).index()).rejects.toThrow(TypeError);
  });
});

describe("list state", () => {
  it("distinguishes loading, empty and failed requests", async () => {
    const controller = new ExampleController(new ExampleRepository([]));
    expect(controller.listState.value.status).toBe("initial");
    const pending = controller.fetchList();
    expect(controller.listState.value.status).toBe("loading");
    await pending;
    expect(controller.listState.value.status).toBe("empty");
    const failed = new ExampleController(new ExampleRepository(null));
    await failed.fetchList();
    expect(failed.listState.value.status).toBe("failed");
  });
  it("keeps newer results when the first response arrives last", async () => {
    let finish!: (rows: string[]) => void;
    const first = new Promise<string[]>((resolve) => {
      finish = resolve;
    });
    const index = vi.fn().mockReturnValueOnce(first).mockResolvedValueOnce(["new"]);
    const controller = new ExampleController({ index });
    const pending = controller.fetchList();
    await controller.fetchList();
    expect(index.mock.calls[0]?.[1].aborted).toBe(true);
    finish(["old"]);
    await pending;
    expect(controller.listState.value).toEqual({ status: "success", data: ["new"] });
  });
  it("ignores a response after cancellation", async () => {
    const controller = new ExampleController(new ExampleRepository(["old"]));
    const pending = controller.fetchList();
    controller.cancel();
    await pending;
    expect(controller.listState.value.status).toBe("initial");
  });
});

it("keeps top-level route names and paths unique", () => {
  const names = routes.map((route) => route.name).filter(Boolean);
  expect(new Set(names).size).toBe(names.length);
  expect(new Set(routes.map((route) => route.path)).size).toBe(routes.length);
});
