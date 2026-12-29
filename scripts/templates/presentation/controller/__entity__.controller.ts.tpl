import CrudController from "@base/Presentation/Controller/crudController";
import type __Name__Model from "../../core/models/__entity__.model";
import __Name__Repository from "../../data/repo/__entity__.repository";

export default class __Name__Controller extends CrudController<__Name__Model> {
  protected readonly repository = new __Name__Repository();
}
