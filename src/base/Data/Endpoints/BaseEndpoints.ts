export abstract class BaseEndpoints {
  protected abstract readonly prefix: string;

  protected url(path = "") {
    return [this.prefix, path].filter(Boolean).join("/");
  }
}
