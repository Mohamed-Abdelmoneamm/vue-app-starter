import type Params from "@base/Core/Params/params";
import { ExampleStatus } from "../enums/example.enum";

export interface ExamplePayload {
  name: string;
  email: string;
  status: ExampleStatus;
}

export default class ExamplePayloadParam implements Params {
  constructor(readonly data: ExamplePayload) {}

  toMap() {
    const name = this.data.name.trim();
    const email = this.data.email.trim();
    const { status } = this.data;
    if (
      !name ||
      name.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 ||
      !Object.values(ExampleStatus).includes(status)
    ) {
      throw new TypeError("Check name, email and status");
    }
    return { name, email, status };
  }
}
