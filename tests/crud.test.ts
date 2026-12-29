import { describe, it, expect } from "vitest";
import { localCrudClient } from "@base/Core/Testing/localCrudClient";
import CrudApiService from "@base/Data/ApiService/crudApiService";
import CrudRepository from "@base/Domain/Repositories/crudRepository";
import CrudController from "@base/Presentation/Controller/crudController";
import IndexParams from "@base/Core/Params/indexParams";

class TestApi extends CrudApiService {
  protected endpoints = {
    index: "people",
    store: "people",
    show: (id: number) => "people/" + id,
    update: (id: number) => "people/" + id,
    delete: (id: number) => "people/" + id,
  };
}

function createController() {
  const data = new Map<string, string>();
  const storage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  };
  class Repository extends CrudRepository<string> {
    protected api = new TestApi(localCrudClient("people", storage));
    protected fromJson(value: unknown) {
      if (
        !value ||
        typeof value !== "object" ||
        !("name" in value) ||
        typeof value.name !== "string"
      )
        throw new TypeError();
      return value.name;
    }
  }
  class Controller extends CrudController<string> {
    protected repository = new Repository();
  }
  return new Controller();
}
const record = (id: number) => ({ id, toMap: () => ({ id }) });
const payload = (name: string) => ({
  toMap: () => ({ name, email: "demo@example.com", status: "active" }),
});

describe("CRUD lifecycle", () => {
  it("loads a page and filters rows before pagination", async () => {
    const controller = createController();
    await controller.fetchList(new IndexParams("", 2, 5));
    expect(controller.total).toBe(6);
    expect(controller.listState.value).toEqual({ status: "success", data: ["Aya Hassan"] });
    await controller.fetchList(new IndexParams(" MOHAMED "));
    expect(controller.total).toBe(1);
    expect(controller.listState.value).toEqual({ status: "success", data: ["Mohamed Abdelmoneam"] });
  });

  it("creates, reads, updates and deletes a record", async () => {
    const controller = createController();
    expect(await controller.create(payload("New"))).toBe(true);
    await controller.fetchOne(record(7));
    expect(controller.itemState.value).toEqual({ status: "success", data: "New" });
    expect(await controller.update(record(7), payload("Edited"))).toBe(true);
    await controller.fetchOne(record(7));
    expect(controller.itemState.value).toEqual({ status: "success", data: "Edited" });
    expect(await controller.delete(record(7))).toBe(true);
    await controller.fetchOne(record(7));
    expect(controller.itemState.value.status).toBe("failed");
  });

  it("handles missing records and prevents duplicate saves", async () => {
    const controller = createController();
    expect(await controller.update(record(999), payload("Missing"))).toBe(false);
    expect(controller.saveFailed.value).toBe(true);
    const first = controller.create(payload("Once"));
    expect(await controller.create(payload("Duplicate"))).toBe(false);
    expect(await first).toBe(true);
    expect(controller.saveFailed.value).toBe(false);
    await controller.fetchList();
    expect(controller.total).toBe(7);
  });
});
