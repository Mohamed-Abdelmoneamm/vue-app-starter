import CrudController from "@base/Presentation/Controller/crudController";
import type ExampleModel from "../../core/models/example.model";
import ExampleRepository from "../../data/repo/example.repository";

export default class ExampleController extends CrudController<ExampleModel> {
  protected readonly repository = new ExampleRepository();
}
