import BaseRepository from "@base/Domain/Repositories/baseRepository";
import __Name__ApiService from "../api/__slug__.api-service";
import __Name__Model from "../../core/models/__slug__.model";

export default class __Name__Repository extends BaseRepository<__Name__Model> {
  protected readonly api = new __Name__ApiService();
  protected readonly fromJson = __Name__Model.fromJson;
}
