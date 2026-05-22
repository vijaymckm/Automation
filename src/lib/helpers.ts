import { employees } from "@/lib/mock-data";

export function getStatusVariant(status: string): "success" | "warning" | "error" | "info" {
  switch (status) {
    case "converted":
      return "success";
    case "qualified":
      return "info";
    case "contacted":
      return "warning";
    case "lost":
      return "error";
    default:
      return "info";
  }
}

export function getEmployeeName(employeeId: string): string {
  const employee = employees.find((e) => e.id === employeeId);
  return employee ? employee.name : "Unassigned";
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
