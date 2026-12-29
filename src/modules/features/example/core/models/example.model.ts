import BaseModel from "@base/Core/Models/baseModel";
import { ExampleStatus } from "../enums/example.enum";

export default class ExampleModel extends BaseModel {
  constructor(
    public override readonly id: number,
    public readonly name: string,
    public readonly email: string,
    public readonly status: ExampleStatus,
    public readonly createdAt?: Date,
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
      (value.status !== ExampleStatus.Active && value.status !== ExampleStatus.Inactive)
    ) {
      throw new TypeError("Invalid example record");
    }
    const date =
      "createdAt" in value && typeof value.createdAt === "string"
        ? new Date(value.createdAt)
        : undefined;
    return new ExampleModel(
      value.id,
      value.name,
      value.email,
      value.status,
      date && Number.isFinite(date.getTime()) ? date : undefined,
    );
  }
}
