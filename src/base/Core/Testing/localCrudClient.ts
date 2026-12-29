import axios from "axios";
import { env, author } from "@base/Core/Config";

interface Row {
  id: number;
  name: string;
  email: string;
  status: string;
  createdAt?: string;
}

interface Collection {
  rows: Row[];
  nextId: number;
}

function sample(): Collection {
  const names = [author, "Nour Ali", "Sara Chen", "Omar Adel", "Sam Lee", "Aya Hassan"];
  const today = new Date();
  const monthsAgo = [0, 0, 1, 3, 3, 5];
  return {
    nextId: names.length + 1,
    rows: names.map((name, i) => ({
      id: i + 1,
      name,
      email: name.split(" ")[0]?.toLowerCase() + "@example.com",
      status: i % 3 === 2 ? "inactive" : "active",
      createdAt: new Date(
        today.getFullYear(),
        today.getMonth() - (monthsAgo[i] ?? 0),
        1,
      ).toISOString(),
    })),
  };
}

// A demo transport. All requests stay in this browser, even when a real API is configured.
export function localCrudClient(
  resource: string,
  storage: Pick<Storage, "getItem" | "setItem"> = localStorage,
) {
  const key = [import.meta.env.BASE_URL, env.appName, resource, "demo-v1"].join(":");
  return axios.create({
    adapter: async (config) => {
      const raw = storage.getItem(key);
      const db: Collection = raw === null ? sample() : JSON.parse(raw);
      // Keep the sample dates fixed across visits, including month boundaries.
      if (raw === null) storage.setItem(key, JSON.stringify(db));
      const { rows } = db;
      const id = Number(config.url?.split("/")[1]);
      const index = rows.findIndex((row) => row.id === id);
      const reply = (data: unknown) => ({
        data,
        headers: {},
        status: 200,
        statusText: "OK",
        config,
      });
      if (config.method === "get" && config.url === resource) {
        const query = String(config.params?.search ?? "")
          .trim()
          .toLowerCase();
        const source = config.params?.recent ? rows.slice(0, config.params.recent) : rows;
        const filtered = source.filter(
          (row) =>
            (!config.params?.status || row.status === config.params.status) &&
            (row.name + " " + row.email).toLowerCase().includes(query),
        );
        const size = Number(config.params?.per_page ?? 10);
        const start = (Number(config.params?.page ?? 1) - 1) * size;
        return reply({
          data: filtered.slice(start, start + size),
          meta: { total: filtered.length },
        });
      }
      if (config.method !== "post" && index === -1) throw new Error("Record not found");
      if (config.method === "get") return reply({ data: rows[index] });
      if (config.method === "delete") rows.splice(index, 1);
      else if (config.method === "post")
        rows.unshift({
          ...JSON.parse(config.data),
          id: db.nextId++,
          createdAt: new Date().toISOString(),
        });
      else if (config.method === "put")
        rows[index] = { ...JSON.parse(config.data), id, createdAt: rows[index]?.createdAt };
      else throw new Error("Unsupported operation");
      storage.setItem(key, JSON.stringify(db));
      return reply(null);
    },
  });
}
