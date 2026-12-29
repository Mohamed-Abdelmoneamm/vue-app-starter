import BaseModel from "@base/Core/Models/baseModel";

export default class __Name__Model extends BaseModel {
  constructor(id: string | number, public readonly name: string) {
    super(id);
  }

  static fromJson(value: unknown) {
    if (
      !value || typeof value !== "object" ||
      !("id" in value) || (typeof value.id !== "number" && typeof value.id !== "string") ||
      !("name" in value) || typeof value.name !== "string"
    ) {
      throw new TypeError("Invalid __slug__ record");
    }
    return new __Name__Model(value.id, value.name);
  }
}
