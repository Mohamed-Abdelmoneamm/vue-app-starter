import BaseModel from "@base/Core/Models/baseModel";
import { __Name__Status } from "../enums/__entity__.enum";

export default class __Name__Model extends BaseModel {
  constructor(
    public override readonly id: number,
    public readonly name: string,
    public readonly email: string,
    public readonly status: __Name__Status,
  ) {
    super(id);
  }

  static fromJson(value: unknown) {
    if (
      !value ||
      typeof value !== "object" ||
      !("id" in value) ||
      typeof value.id !== "number" ||
      !Number.isSafeInteger(value.id) ||
      value.id < 1 ||
      !("name" in value) ||
      typeof value.name !== "string" ||
      !("email" in value) ||
      typeof value.email !== "string" ||
      !("status" in value) ||
      (value.status !== __Name__Status.Active && value.status !== __Name__Status.Inactive)
    ) {
      throw new TypeError("Invalid __entity__ record");
    }
    return new __Name__Model(value.id, value.name, value.email, value.status);
  }
}
