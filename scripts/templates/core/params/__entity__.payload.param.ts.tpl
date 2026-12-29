import type Params from "@base/Core/Params/params";
import { __Name__Status } from "../enums/__entity__.enum";

export interface __Name__Payload {
  name: string;
  email: string;
  status: __Name__Status;
}

export default class __Name__PayloadParam implements Params {
  constructor(readonly data: __Name__Payload) {}

  toMap() {
    const name = this.data.name.trim();
    const email = this.data.email.trim();
    const { status } = this.data;
    if (
      !name ||
      name.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 ||
      !Object.values(__Name__Status).includes(status)
    ) {
      throw new TypeError("Check name, email and status");
    }
    return { name, email, status };
  }
}
