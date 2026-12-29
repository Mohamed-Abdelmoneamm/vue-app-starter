import axios from "axios";
import { env } from "@base/Core/Config";

export const http = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15000,
  headers: { Accept: "application/json" },
});
