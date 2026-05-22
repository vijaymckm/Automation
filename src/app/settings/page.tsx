"use client";

import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  ChevronDown,
  ChevronRight,
  Copy,
  CheckCircle2,
} from "lucide-react";

const tabs = ["Services", "Employees", "WhatsApp", "Notifications"];

const services = [
  {
    id: "svc-001",
    name: "Tax Filing",
    subServices: ["ITR Filing", "TDS Return", "GST Return", "Tax Planning"],
  },
  {
    id: "svc-002",
    name: "GST Registration",
    subServices: ["New Registration", "Amendment", "Cancellation"],
  },
  {
    id: "svc-003",
    name: "Business Setup",
    subServices: [
      "Company Registration",
      "LLP Registration",
      "Trademark Registration",
      "FSSAI License",
      "Import Export Code",
    ],
  },
  {
    id: "svc-004",
    name: "Compliance",
    subServices: ["Annual Filing", "ROC Filing", "GST Return Filing"],
  },
];

const employeeList = [
  { id: "emp-001", name: "Arjun Desai", role: "Business Registration Specialist", active: true },
  { id: "emp-002", name: "Nisha Gupta", role: "Tax Consultant", active: true },
  { id: "emp-003", name: "Ravi Shankar", role: "Compliance Manager", active: true },
  { id: "emp-004", name: "Pooja Agarwal", role: "License & Permit Specialist", active: true },
  { id: "emp-005", name: "Karthik Menon", role: "Tax Return Specialist", active: false },
  { id: "emp-006", name: "Divya Krishnan", role: "Senior Accountant", active: true },
];

const messageTemplates = [
  { id: "tpl-001", name: "Welcome Message", preview: "Welcome to JAS! How can we help you today?" },
  { id: "tpl-002", name: "Follow-up Reminder", preview: "Hi {name}, just following up on your {service} inquiry..." },
  { id: "tpl-003", name: "Document Request", preview: "Hi {name}, please upload the required documents for your {service}." },
  { id: "tpl-004", name: "Service Completion", preview: "Great news! Your {service} has been completed successfully." },
];

const notificationTypes = [
  { id: "notif-new-lead", label: "New Lead", description: "Get notified when a new lead comes in via WhatsApp or Meta Ads", enabled: true },
  { id: "notif-document", label: "Document Uploaded", description: "Receive alerts when clients upload new documents", enabled: true },
  { id: "notif-workflow", label: "Workflow Complete", description: "Notifications when automated workflows finish execution", enabled: false },
  { id: "notif-assignment", label: "Employee Assignment", description: "Alert when a lead is assigned to an employee", enabled: true },
  { id: "notif-report", label: "Daily Report", description: "Receive a daily summary of leads, conversions, and activity", enabled: false },
];

function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ${
        enabled ? "bg-green-500" : "bg-white/10"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white transition-transform duration-200 ${
          enabled ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Services");
  const [expandedServices, setExpandedServices] = useState<string[]>([]);
  const [employeeStatuses, setEmployeeStatuses] = useState<Record<string, boolean>>(
    Object.fromEntries(employeeList.map((e) => [e.id, e.active]))
  );
  const [notifStatuses, setNotifStatuses] = useState<Record<string, boolean>>(
    Object.fromEntries(notificationTypes.map((n) => [n.id, n.enabled]))
  );
  const [copiedWebhook, setCopiedWebhook] = useState(false);

  const toggleServiceExpand = (id: string) => {
    setExpandedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const toggleEmployeeStatus = (id: string) => {
    setEmployeeStatuses((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleNotification = (id: string) => {
    setNotifStatuses((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyWebhook = () => {
    navigator.clipboard.writeText("https://api.jasautomation.com/webhooks/whatsapp");
    setCopiedWebhook(true);
    setTimeout(() => setCopiedWebhook(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="mt-1 text-white/60">
          Configure services, integrations, and notifications
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="overflow-x-auto -mx-2 px-2">
        <div className="flex gap-1 rounded-2xl bg-white/5 p-1 border border-white/10 w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                activeTab === tab
                  ? "bg-green-500 text-white"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "Services" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Service Menu</h2>
            <button className="inline-flex items-center gap-2 rounded-xl bg-green-500/10 border border-green-500/20 px-4 py-2 text-sm font-medium text-green-400 transition-all duration-200 hover:bg-green-500/20">
              <Plus className="h-4 w-4" />
              Add Service
            </button>
          </div>
          {services.map((service) => {
            const isExpanded = expandedServices.includes(service.id);
            return (
              <div
                key={service.id}
                className="glass-card overflow-hidden"
              >
                <div
                  className="flex items-center gap-3 px-6 py-4 cursor-pointer"
                  onClick={() => toggleServiceExpand(service.id)}
                >
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-gray-400 shrink-0" />
                  )}
                  <span className="flex-1 text-sm font-medium text-white">
                    {service.name}
                  </span>
                  <span className="text-xs text-gray-400 mr-3">
                    {service.subServices.length} sub-services
                  </span>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-all"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                {isExpanded && (
                  <div className="border-t border-white/5 px-6 py-3 space-y-2">
                    {service.subServices.map((sub, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-2.5"
                      >
                        <span className="flex-1 text-sm text-gray-300">
                          {sub}
                        </span>
                        <button className="p-1 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-all">
                          <Pencil className="h-3 w-3" />
                        </button>
                        <button className="p-1 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-all">
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {activeTab === "Employees" && (
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10">
            <h2 className="text-lg font-semibold text-white">
              Employee Management
            </h2>
          </div>
          <div className="divide-y divide-white/5">
            {employeeList.map((emp) => (
              <div
                key={emp.id}
                className="flex items-center gap-4 px-6 py-4"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {emp.name}
                  </p>
                  <p className="text-xs text-gray-400">{emp.role}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400">
                    {employeeStatuses[emp.id] ? "Active" : "Inactive"}
                  </span>
                  <Toggle
                    enabled={employeeStatuses[emp.id]}
                    onToggle={() => toggleEmployeeStatus(emp.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "WhatsApp" && (
        <div className="space-y-6">
          {/* Connection Status */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold text-white mb-4">
              Connection Status
            </h2>
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-green-400">
                Connected
              </span>
            </div>
            <p className="mt-2 text-xs text-gray-400">
              WhatsApp Business API is active and receiving messages.
            </p>
          </div>

          {/* Webhook URL */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold text-white mb-4">
              Webhook URL
            </h2>
            <div className="flex items-center gap-2">
              <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-gray-300 font-mono truncate">
                https://api.jasautomation.com/webhooks/whatsapp
              </div>
              <button
                onClick={copyWebhook}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-all hover:bg-white/10 hover:text-white"
              >
                {copiedWebhook ? (
                  <CheckCircle2 className="h-4 w-4 text-green-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Message Templates */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold text-white mb-4">
              Message Templates
            </h2>
            <div className="space-y-3">
              {messageTemplates.map((template) => (
                <div
                  key={template.id}
                  className="rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
                >
                  <p className="text-sm font-medium text-white">
                    {template.name}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {template.preview}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "Notifications" && (
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10">
            <h2 className="text-lg font-semibold text-white">
              Notification Preferences
            </h2>
          </div>
          <div className="divide-y divide-white/5">
            {notificationTypes.map((notif) => (
              <div
                key={notif.id}
                className="flex items-center gap-4 px-6 py-4"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">
                    {notif.label}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {notif.description}
                  </p>
                </div>
                <Toggle
                  enabled={notifStatuses[notif.id]}
                  onToggle={() => toggleNotification(notif.id)}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
