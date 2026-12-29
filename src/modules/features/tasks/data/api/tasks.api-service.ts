import axios from "axios";
import BaseApiService from "@base/Data/ApiService/baseApiService";
import TasksEndpoints from "./tasks.endpoints";

export default class TasksApiService extends BaseApiService {
  // The demo always uses the bundled fixture, even with a custom API origin.
  constructor() {
    super(axios.create({ baseURL: import.meta.env.BASE_URL }));
  }
  protected readonly endpoints = new TasksEndpoints();
}
