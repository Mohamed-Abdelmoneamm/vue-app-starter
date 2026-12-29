import { ExampleStatus } from "./enums/example.enum";
import type ExampleModel from "./models/example.model";

export function employeeStats(
  employees: Pick<ExampleModel, "status" | "createdAt">[],
  period: number,
  now = new Date(),
) {
  const months = Array.from({ length: period }, (_, i) => ({
    date: new Date(now.getFullYear(), now.getMonth() - period + 1 + i, 1),
    count: 0,
  }));
  let active = 0;
  let undated = 0;
  for (const employee of employees) {
    if (employee.status === ExampleStatus.Active) active++;
    const date = employee.createdAt;
    if (!date) {
      undated++;
      continue;
    }
    const age = (now.getFullYear() - date.getFullYear()) * 12 + now.getMonth() - date.getMonth();
    const month = months[period - 1 - age];
    if (month) month.count++;
  }
  const total = employees.length;
  return { total, active, inactive: total - active, undated, months };
}
