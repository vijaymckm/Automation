"use client";

import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  Mail,
  Bell,
  HardDrive,
  Sheet,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import { workflows } from "@/lib/mock-data";

const pipelineSteps = [
  { name: "Meta Ads", status: "completed" },
  { name: "WhatsApp Bot", status: "active" },
  { name: "Lead Capture", status: "active" },
  { name: "Document Collection", status: "active" },
  { name: "Google Drive", status: "completed" },
  { name: "Google Sheets", status: "completed" },
];

const notificationLogs = [
  {
    id: "notif-001",
    timestamp: "2024-01-15T10:35:00Z",
    type: "whatsapp",
    recipient: "Rahul Sharma",
    message: "Welcome to JAS! Your registration process has started.",
    status: "delivered",
  },
  {
    id: "notif-002",
    timestamp: "2024-01-15T10:30:00Z",
    type: "system",
    recipient: "Arjun Desai",
    message: "New lead assigned: Rahul Sharma - Company Registration",
    status: "delivered",
  },
  {
    id: "notif-003",
    timestamp: "2024-01-15T09:00:00Z",
    type: "whatsapp",
    recipient: "Priya Patel",
    message: "Hi Priya, just following up on your GST registration...",
    status: "delivered",
  },
  {
    id: "notif-004",
    timestamp: "2024-01-15T08:45:00Z",
    type: "email",
    recipient: "Sneha Reddy",
    message: "Your annual filing service has been completed successfully.",
    status: "delivered",
  },
  {
    id: "notif-005",
    timestamp: "2024-01-15T08:00:00Z",
    type: "whatsapp",
    recipient: "Anjali Mehta",
    message: "Welcome to JAS! How can we help with your LLP registration?",
    status: "delivered",
  },
  {
    id: "notif-006",
    timestamp: "2024-01-14T16:20:00Z",
    type: "whatsapp",
    recipient: "Amit Kumar",
    message: "Please upload the required documents for trademark filing.",
    status: "failed",
  },
  {
    id: "notif-007",
    timestamp: "2024-01-14T14:30:00Z",
    type: "system",
    recipient: "Nisha Gupta",
    message: "Reminder: Follow up with Vikram Singh pending for 24h.",
    status: "pending",
  },
  {
    id: "notif-008",
    timestamp: "2024-01-14T12:00:00Z",
    type: "email",
    recipient: "Deepak Verma",
    message: "Your ROC filing documents have been received and verified.",
    status: "delivered",
  },
];

function getStepStatusColor(status: string): string {
  switch (status) {
    case "completed":
      return "border-green-500/30 text-green-400";
    case "active":
      return "border-blue-500/30 text-blue-400";
    default:
      return "border-white/10 text-gray-400";
  }
}

function getStepDotColor(status: string): string {
  switch (status) {
    case "completed":
      return "bg-green-500";
    case "active":
      return "bg-blue-500 animate-pulse";
    default:
      return "bg-gray-500";
  }
}

function getWorkflowStatusVariant(
  status: string
): "success" | "warning" | "info" {
  switch (status) {
    case "active":
      return "success";
    case "paused":
      return "warning";
    default:
      return "info";
  }
}

function getNotifIcon(type: string) {
  switch (type) {
    case "whatsapp":
      return <MessageCircle className="h-4 w-4 text-green-400" />;
    case "email":
      return <Mail className="h-4 w-4 text-blue-400" />;
    default:
      return <Bell className="h-4 w-4 text-yellow-400" />;
  }
}

function getNotifStatusVariant(
  status: string
): "success" | "error" | "warning" {
  switch (status) {
    case "delivered":
      return "success";
    case "failed":
      return "error";
    default:
      return "warning";
  }
}

function formatTimestamp(dateStr: string): string {
  return new Date(dateStr).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function WorkflowsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Workflow Monitoring</h1>
        <p className="mt-1 text-white/60">
          Track automation pipelines and notification delivery
        </p>
      </div>

      {/* Pipeline Visualization */}
      <div className="glass-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Automation Pipeline
        </h2>
        <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2">
          {pipelineSteps.map((step, index) => (
            <div key={step.name} className="flex items-center gap-2 shrink-0">
              <div
                className={`rounded-xl border bg-white/[0.02] px-4 py-3 ${getStepStatusColor(step.status)}`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`h-2 w-2 rounded-full ${getStepDotColor(step.status)}`}
                  />
                  <span className="text-sm font-medium">{step.name}</span>
                </div>
              </div>
              {index < pipelineSteps.length - 1 && (
                <ArrowRight className="h-4 w-4 text-white/30 shrink-0" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            Completed
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-blue-500" />
            Active
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-gray-500" />
            Pending
          </div>
        </div>
      </div>

      {/* Automation Progress */}
      <div className="glass-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Automation Progress
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {workflows.map((workflow) => {
            const successCount = workflow.runsToday;
            const failureCount = Math.max(
              0,
              Math.floor(workflow.runsToday * 0.1)
            );
            const progressPercent = workflow.status === "active" ? 75 + (workflow.runsToday % 5) * 4 : workflow.status === "paused" ? 50 : 0;

            return (
              <div
                key={workflow.id}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-medium text-white">
                    {workflow.name}
                  </h3>
                  <Badge variant={getWorkflowStatusVariant(workflow.status)}>
                    {workflow.status.charAt(0).toUpperCase() +
                      workflow.status.slice(1)}
                  </Badge>
                </div>
                <div className="text-xs text-gray-400">
                  Last run:{" "}
                  {workflow.lastRun
                    ? formatTimestamp(workflow.lastRun)
                    : "Never"}
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-green-400">
                    <CheckCircle2 className="mr-1 inline h-3 w-3" />
                    {successCount} success
                  </span>
                  <span className="text-red-400">
                    {failureCount} failed
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-green-500 transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Integration Status */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="glass-card p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20">
              <HardDrive className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Google Drive</h3>
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-xs text-green-400">Connected</span>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
              <p className="text-xs text-gray-400">Last Sync</p>
              <p className="mt-0.5 text-sm font-medium text-white">2 min ago</p>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
              <p className="text-xs text-gray-400">Files Synced</p>
              <p className="mt-0.5 text-sm font-medium text-white">847</p>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10 border border-green-500/20">
              <Sheet className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Google Sheets
              </h3>
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-xs text-green-400">Connected</span>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
              <p className="text-xs text-gray-400">Last Sync</p>
              <p className="mt-0.5 text-sm font-medium text-white">5 min ago</p>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
              <p className="text-xs text-gray-400">Rows Synced</p>
              <p className="mt-0.5 text-sm font-medium text-white">2,341</p>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Logs */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-5 w-5 text-green-400" />
          <h2 className="text-lg font-semibold text-white">
            Notification Logs
          </h2>
        </div>
        <div className="space-y-2">
          {notificationLogs.map((log) => (
            <div
              key={log.id}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
            >
              <span className="text-xs text-gray-400 shrink-0 w-28">
                {formatTimestamp(log.timestamp)}
              </span>
              <div className="shrink-0">{getNotifIcon(log.type)}</div>
              <span className="text-sm text-white font-medium shrink-0 w-32 truncate">
                {log.recipient}
              </span>
              <span className="flex-1 text-sm text-gray-400 truncate">
                {log.message}
              </span>
              <div className="shrink-0">
                <Badge variant={getNotifStatusVariant(log.status)}>
                  {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
