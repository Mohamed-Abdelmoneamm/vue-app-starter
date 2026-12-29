import BaseRepository from "@base/Domain/Repositories/baseRepository";
import TasksApiService from "../api/tasks.api-service";
import TasksModel from "../../core/models/tasks.model";

export default class TasksRepository extends BaseRepository<TasksModel> {
  protected readonly api = new TasksApiService();
  protected readonly fromJson = TasksModel.fromJson;
}
