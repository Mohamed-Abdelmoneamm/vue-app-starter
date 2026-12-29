export type DataState<T> =
  | { status: "initial" | "loading" | "empty" }
  | { status: "success"; data: T }
  | { status: "failed"; error: unknown };
