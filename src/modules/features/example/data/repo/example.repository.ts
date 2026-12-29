import CrudRepository from "@base/Domain/Repositories/crudRepository";
import ExampleApiService from "../api/example.api-service";
import ExampleModel from "../../core/models/example.model";

export default class ExampleRepository extends CrudRepository<ExampleModel> {
  protected readonly api = new ExampleApiService();
  protected readonly fromJson = ExampleModel.fromJson;
}
