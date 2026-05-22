"use client";

import {
  Users,
  GitBranch,
  UserCircle,
  MessageSquare,
  UserPlus,
  Send,
  RefreshCw,
  FileUp,
  Zap,
  Activity,
} from "lucide-react";
import StatsCard from "@/components/ui/StatsCard";
import { leads, employees, workflows, activities, analyticsData } from "@/lib/mock-data";

const activityIcons: Record<string, React.ElementType> = {
  lead_created: UserPlus,
  message_sent: Send,
  status_changed: RefreshCw,
  workflow_triggered: Zap,
  document_uploaded: FileUp,
};

function formatTimestamp(timestamp: string) {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function DashboardPage() {
  const activeWorkflows = workflows.filter((w) => w.status === "active");
  const assignedEmployees = employees.filter((e) => e.assignedLeads > 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="mt-1 text-white/60">Welcome to JAS Automation OS</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Leads"
          value={leads.length}
          icon={Users}
          trend={{ value: analyticsData.leadGrowth, isPositive: true }}
        />
        <StatsCard
          title="Active Workflows"
          value={activeWorkflows.length}
          icon={GitBranch}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="Assigned Employees"
          value={assignedEmployees.length}
          icon={UserCircle}
        />
        <StatsCard
          title="Messages Sent"
          value={analyticsData.messagesSentToday}
          icon={MessageSquare}
          trend={{ value: 15, isPositive: true }}
        />
      </div>

      {/* Automation Analytics */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white">Automation Analytics</h2>
        <p className="mt-1 text-sm text-gray-400">Weekly and monthly performance metrics</p>
        <div className="mt-6 space-y-5">
          <ProgressMetric label="Lead Conversion Rate" value={analyticsData.conversionRate} max={100} suffix="%" />
          <ProgressMetric label="Response Rate" value={82} max={100} suffix="%" />
          <ProgressMetric label="Workflow Success Rate" value={94} max={100} suffix="%" />
          <ProgressMetric label="Document Collection" value={67} max={100} suffix="%" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Activity Feed */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
          <p className="mt-1 text-sm text-gray-400">Latest events across the platform</p>
          <div className="mt-4 space-y-3">
            {activities.slice(0, 7).map((activity) => {
              const Icon = activityIcons[activity.type] || Activity;
              return (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 transition-all duration-200 hover:bg-white/5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-500/10">
                    <Icon className="h-4 w-4 text-primary-500" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-white/90">{activity.description}</p>
                    <p className="mt-0.5 text-xs text-gray-400">
                      {activity.user} &middot; {formatTimestamp(activity.timestamp)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Workflow Status Cards */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white">Workflow Status</h2>
          <p className="mt-1 text-sm text-gray-400">Active automations overview</p>
          <div className="mt-4 space-y-3">
            {workflows.map((workflow) => (
              <div
                key={workflow.id}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-all duration-200 hover:bg-white/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-2.5 w-2.5 rounded-full ${
                        workflow.status === "active"
                          ? "bg-green-500"
                          : workflow.status === "paused"
                          ? "bg-yellow-500"
                          : "bg-gray-500"
                      }`}
                    />
                    <span className="text-sm font-medium text-white">{workflow.name}</span>
                  </div>
                  <span className="text-xs text-gray-400 capitalize">{workflow.status}</span>
                </div>
                <p className="mt-2 text-xs text-gray-400">{workflow.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-gray-500">Runs today: {workflow.runsToday}</span>
                  {workflow.status === "active" && (
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-green-500"
                          style={{ width: `${Math.min(workflow.runsToday * 12.5, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs text-green-400">
                        {Math.min(workflow.runsToday * 12.5, 100).toFixed(0)}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgressMetric({
  label,
  value,
  max,
  suffix = "",
}: {
  label: string;
  value: number;
  max: number;
  suffix?: string;
}) {
  const percentage = (value / max) * 100;
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-400">{label}</span>
        <span className="text-sm font-medium text-white">
          {value}
          {suffix}
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-400 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
