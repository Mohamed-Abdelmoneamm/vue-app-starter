import BaseController from "@base/Presentation/Controller/baseController";
import type __Name__Model from "../../core/models/__slug__.model";
import __Name__Repository from "../../data/repo/__slug__.repository";

export default class __Name__Controller extends BaseController<__Name__Model> {
  protected readonly repository = new __Name__Repository();
}
