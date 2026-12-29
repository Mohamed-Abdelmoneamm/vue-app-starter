import CrudApiService from "@base/Data/ApiService/crudApiService";
import ExampleEndpoints from "./example.endpoints";
import { localCrudClient } from "@base/Core/Testing/localCrudClient";
export default class ExampleApiService extends CrudApiService {
  protected readonly endpoints = new ExampleEndpoints();
  constructor() {
    super(localCrudClient("example"));
  }
}
