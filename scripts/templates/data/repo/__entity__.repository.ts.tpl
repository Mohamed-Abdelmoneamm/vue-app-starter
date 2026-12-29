import CrudRepository from "@base/Domain/Repositories/crudRepository";
import __Name__ApiService from "../api/__entity__.api-service";
import __Name__Model from "../../core/models/__entity__.model";

export default class __Name__Repository extends CrudRepository<__Name__Model> {
  protected readonly api = new __Name__ApiService();
  protected readonly fromJson = __Name__Model.fromJson;
}
