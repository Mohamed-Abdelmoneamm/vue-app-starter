import { describe, expect, it } from "vitest";
import { localCrudClient } from "@base/Core/Testing/localCrudClient";
import { employeeStats } from "@features/example/core/employeeStats";
import { ExampleStatus } from "@features/example/core/enums/example.enum";
import ExampleModel from "@features/example/core/models/example.model";

describe("employee dashboard", () => {
  it("groups additions by calendar month across years, separately from status totals", () => {
    const active = { status: ExampleStatus.Active };
    const stats = employeeStats(
      [
        { ...active, createdAt: new Date(2025, 11, 30) },
        { ...active, createdAt: new Date(2026, 9, 31) },
        { ...active, createdAt: new Date(2026, 11, 31) },
        { status: ExampleStatus.Inactive, createdAt: new Date(2027, 0, 1) },
        active,
      ],
      3,
      new Date(2027, 0, 18),
    );
    expect(stats).toMatchObject({ total: 5, active: 4, inactive: 1, undated: 1 });
    expect(stats.months.map((m) => m.count)).toEqual([0, 1, 1]);
  });

  it("shows zero counts when the directory is empty", () => {
    const stats = employeeStats([], 6);
    expect(stats.total).toBe(0);
    expect(stats.months.map((m) => m.count)).toEqual([0, 0, 0, 0, 0, 0]);
  });

  it("keeps creation dates and recent order when an employee is edited", async () => {
    let raw: string | null = null;
    const client = localCrudClient("example", {
      getItem: () => raw,
      setItem: (_, data) => {
        raw = data;
      },
    });
    const employee = { name: "New hire", email: "new@example.org", status: "active" };
    const recent = async () =>
      (await client.get("example", { params: { recent: 5 } })).data.data.map(ExampleModel.fromJson);
    const sample = await recent();
    expect(sample).toHaveLength(5);
    await client.post("example", employee);
    await client.put("example/" + sample[0].id, { ...employee, status: "inactive" });
    const updated = await recent();
    expect(updated).toHaveLength(5);
    expect(updated[0].name).toBe(employee.name);
    expect(updated[0].createdAt).toBeInstanceOf(Date);
    expect(updated[1].createdAt).toEqual(sample[0].createdAt);
    expect(updated[1].status).toBe("inactive");
  });
});
