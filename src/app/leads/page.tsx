"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, ExternalLink } from "lucide-react";
import SearchInput from "@/components/ui/SearchInput";
import Badge from "@/components/ui/Badge";
import { leads, employees } from "@/lib/mock-data";

const statusOptions = ["All", "New", "Contacted", "Qualified", "Converted", "Lost"];
const serviceOptions = ["All", "Tax Filing", "Business Setup", "Compliance"];

function getStatusVariant(status: string): "success" | "warning" | "error" | "info" {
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

function getEmployeeName(employeeId: string): string {
  const employee = employees.find((e) => e.id === employeeId);
  return employee ? employee.name : "Unassigned";
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function LeadsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [serviceFilter, setServiceFilter] = useState("All");
  const [employeeFilter, setEmployeeFilter] = useState("All");

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      search === "" ||
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.includes(search) ||
      lead.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || lead.status.toLowerCase() === statusFilter.toLowerCase();

    const matchesService =
      serviceFilter === "All" || lead.service === serviceFilter;

    const matchesEmployee =
      employeeFilter === "All" || lead.assignedEmployee === employeeFilter;

    return matchesSearch && matchesStatus && matchesService && matchesEmployee;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Leads</h1>
          <p className="mt-1 text-white/60">Manage and track all your leads</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-2xl bg-green-500 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-green-600 hover:scale-105">
          <Plus className="h-4 w-4" />
          Add Lead
        </button>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <SearchInput
          placeholder="Search by name, phone, or email..."
          value={search}
          onChange={setSearch}
        />
        <div className="flex flex-wrap gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none backdrop-blur-xl transition-all focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20"
          >
            {statusOptions.map((option) => (
              <option key={option} value={option} className="bg-dark-50 text-white">
                {option === "All" ? "Status: All" : option}
              </option>
            ))}
          </select>

          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none backdrop-blur-xl transition-all focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20"
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option} className="bg-dark-50 text-white">
                {option === "All" ? "Service: All" : option}
              </option>
            ))}
          </select>

          <select
            value={employeeFilter}
            onChange={(e) => setEmployeeFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none backdrop-blur-xl transition-all focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20"
          >
            <option value="All" className="bg-dark-50 text-white">
              Employee: All
            </option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id} className="bg-dark-50 text-white">
                {emp.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Leads Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Phone
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Service
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Employee
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Drive
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Created
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className="transition-all duration-200 hover:bg-white/5"
                >
                  <td className="px-6 py-4">
                    <Link
                      href={`/leads/${lead.id}`}
                      className="text-sm font-medium text-white hover:text-green-400 transition-colors"
                    >
                      {lead.name}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{lead.phone}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">{lead.service}</td>
                  <td className="px-6 py-4">
                    <Badge variant={getStatusVariant(lead.status)}>
                      {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {getEmployeeName(lead.assignedEmployee)}
                  </td>
                  <td className="px-6 py-4">
                    {lead.driveLink ? (
                      <a
                        href={lead.driveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-gray-400 transition-all duration-200 hover:bg-green-500/10 hover:text-green-400"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : (
                      <span className="text-xs text-gray-600">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {formatDate(lead.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredLeads.length === 0 && (
          <div className="px-6 py-12 text-center text-sm text-gray-400">
            No leads found matching your filters.
          </div>
        )}
      </div>
    </div>
  );
}
