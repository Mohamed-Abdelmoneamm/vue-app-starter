import type { RecordId } from "@base/Data/ApiService/crudApiService";

export class __Name__ID implements RecordId {
  constructor(readonly id: number) {
    if (!Number.isSafeInteger(id) || id < 1) throw new TypeError("Invalid record ID");
  }
  toMap() {
    return { id: this.id };
  }
}
