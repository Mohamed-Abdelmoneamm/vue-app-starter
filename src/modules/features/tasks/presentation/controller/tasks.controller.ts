import BaseController from "@base/Presentation/Controller/baseController";
import type TasksModel from "../../core/models/tasks.model";
import TasksRepository from "../../data/repo/tasks.repository";

export default class TasksController extends BaseController<TasksModel> {
  protected readonly repository = new TasksRepository();
}
