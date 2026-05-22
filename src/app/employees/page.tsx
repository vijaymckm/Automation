"use client";

import { Users, MessageCircle } from "lucide-react";
import { employees } from "@/lib/mock-data";

function getInitials(name: string): string {
  const parts = name.split(" ");
  return parts.length >= 2
    ? `${parts[0][0]}${parts[parts.length - 1][0]}`
    : parts[0][0];
}

function getStatusColor(status: string): string {
  switch (status) {
    case "connected":
      return "bg-green-500";
    case "disconnected":
      return "bg-red-500";
    default:
      return "bg-yellow-500";
  }
}

function getStatusLabel(status: string): string {
  switch (status) {
    case "connected":
      return "Online";
    case "disconnected":
      return "Offline";
    default:
      return "Pending";
  }
}

export default function EmployeesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Employees</h1>
          <p className="mt-1 text-white/60">
            Manage your team and track performance
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-2xl bg-green-500 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-green-600 hover:scale-105">
          <Users className="h-4 w-4" />
          Add Employee
        </button>
      </div>

      {/* Employee Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {employees.map((employee) => (
          <div
            key={employee.id}
            className="glass-card p-6 transition-all duration-200 hover:scale-[1.02]"
          >
            {/* Top: Avatar + Name + WhatsApp Status */}
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-lg font-bold text-green-400 border border-green-500/20">
                {getInitials(employee.name)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-white truncate">
                  {employee.name}
                </h3>
                <p className="text-sm text-gray-400 truncate">{employee.role}</p>
              </div>
              {/* WhatsApp Status Indicator */}
              <div className="flex items-center gap-1.5 shrink-0">
                <div
                  className={`h-2.5 w-2.5 rounded-full ${getStatusColor(employee.whatsappStatus)}`}
                />
                <span className="text-xs text-gray-400">
                  {getStatusLabel(employee.whatsappStatus)}
                </span>
              </div>
            </div>

            {/* Assigned Leads Badge */}
            <div className="mt-4 flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-400">Assigned Leads</span>
              <span className="ml-auto inline-flex items-center rounded-full bg-green-500/10 border border-green-500/20 px-2.5 py-0.5 text-xs font-medium text-green-400">
                {employee.assignedLeads}
              </span>
            </div>

            {/* Performance Metrics */}
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Performance</span>
                <span className="text-sm font-medium text-white">
                  {employee.performance}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-green-500 transition-all duration-500"
                  style={{ width: `${employee.performance}%` }}
                />
              </div>
            </div>

            {/* Stats Row */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                <p className="text-xs text-gray-400">Response Time</p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  {Math.max(2, 8 - Math.floor(employee.performance / 15))} min
                </p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                <p className="text-xs text-gray-400">Completion Rate</p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  {Math.min(100, employee.performance + 3)}%
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
