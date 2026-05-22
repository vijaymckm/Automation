"use client";

import { use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  Mail,
  Briefcase,
  User,
  FileText,
  MessageSquare,
  StickyNote,
  Clock,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import { leads, employees, documents } from "@/lib/mock-data";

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

function formatTime(timestamp: string): string {
  return new Date(timestamp).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const lead = leads.find((l) => l.id === id);

  if (!lead) {
    return (
      <div className="space-y-6">
        <Link
          href="/leads"
          className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Leads
        </Link>
        <div className="glass-card p-12 text-center">
          <p className="text-lg text-gray-400">Lead not found</p>
        </div>
      </div>
    );
  }

  const leadDocuments = documents.filter((d) => d.leadId === lead.id);

  return (
    <div className="space-y-6">
      {/* Back Navigation */}
      <Link
        href="/leads"
        className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Leads
      </Link>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Client Info Card */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold text-white">Client Information</h2>
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-white">{lead.name}</span>
                <Badge variant={getStatusVariant(lead.status)}>
                  {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                </Badge>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <Phone className="h-4 w-4 text-primary-500" />
                  <span>{lead.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <Mail className="h-4 w-4 text-primary-500" />
                  <span>{lead.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <Briefcase className="h-4 w-4 text-primary-500" />
                  <span>
                    {lead.service} &middot; {lead.subService}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <User className="h-4 w-4 text-primary-500" />
                  <span>{getEmployeeName(lead.assignedEmployee)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Uploaded Documents */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary-500" />
              <h2 className="text-lg font-semibold text-white">Documents</h2>
            </div>
            <div className="mt-4 space-y-3">
              {leadDocuments.length > 0 ? (
                leadDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 transition-all duration-200 hover:bg-white/5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500/10">
                      <FileText className="h-5 w-5 text-primary-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{doc.name}</p>
                      <p className="text-xs text-gray-400">
                        {doc.type} &middot; {doc.size} &middot; {formatDate(doc.uploadedAt)}
                      </p>
                    </div>
                    <Badge variant="info">{doc.type.split(" ")[0]}</Badge>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-400">No documents uploaded yet.</p>
              )}
            </div>
          </div>

          {/* Status History */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary-500" />
              <h2 className="text-lg font-semibold text-white">Status History</h2>
            </div>
            <div className="mt-4 space-y-3">
              <div className="relative pl-6 before:absolute before:left-[7px] before:top-3 before:h-full before:w-px before:bg-white/10">
                <div className="relative pb-4">
                  <div className="absolute left-[-19px] top-1.5 h-2.5 w-2.5 rounded-full bg-green-500" />
                  <p className="text-sm text-white">
                    Status: {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                  </p>
                  <p className="text-xs text-gray-400">Current status</p>
                </div>
                <div className="relative pb-4">
                  <div className="absolute left-[-19px] top-1.5 h-2.5 w-2.5 rounded-full bg-white/30" />
                  <p className="text-sm text-white">Lead Created</p>
                  <p className="text-xs text-gray-400">{formatDate(lead.createdAt)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* WhatsApp Conversation */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary-500" />
              <h2 className="text-lg font-semibold text-white">Conversation</h2>
            </div>
            <div className="mt-4 space-y-3 max-h-[400px] overflow-y-auto">
              {lead.conversations.map((msg) => {
                const isFromLead = msg.sender === "lead";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isFromLead ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                        isFromLead
                          ? "bg-white/10 text-white"
                          : "bg-green-500/20 text-green-100 border border-green-500/20"
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <p
                        className={`mt-1 text-xs ${
                          isFromLead ? "text-gray-400" : "text-green-300/70"
                        }`}
                      >
                        {msg.sender === "bot" ? "Bot" : msg.sender === "employee" ? "Employee" : "Lead"}{" "}
                        &middot; {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Internal Notes */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <StickyNote className="h-5 w-5 text-primary-500" />
                <h2 className="text-lg font-semibold text-white">Internal Notes</h2>
              </div>
              <button className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-400 transition-all duration-200 hover:border-green-500/30 hover:text-green-400">
                Add Note
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {lead.notes ? (
                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-400">
                      {getEmployeeName(lead.assignedEmployee)}
                    </span>
                    <span className="text-xs text-gray-500">{formatDate(lead.createdAt)}</span>
                  </div>
                  <p className="mt-2 text-sm text-white/80">{lead.notes}</p>
                </div>
              ) : (
                <p className="text-sm text-gray-400">No notes yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
