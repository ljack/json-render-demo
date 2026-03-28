"use client";

import { useState } from "react";
import { SpecRenderer, SpecCard } from "@/components/spec-renderer";

const demoSpecs = {
  "User Profile Card": {
    root: "profile-card",
    elements: {
      "profile-card": {
        type: "Card",
        props: { title: "User Profile", maxWidth: "md" },
        children: ["profile-content"],
      },
      "profile-content": {
        type: "Stack",
        props: { direction: "column", gap: "md" },
        children: [
          "user-header",
          "separator-1",
          "user-details",
          "action-buttons",
        ],
      },
      "user-header": {
        type: "Stack",
        props: { direction: "row", gap: "md", align: "center" },
        children: ["avatar", "user-info"],
      },
      avatar: {
        type: "Avatar",
        props: { name: "Jane Doe", size: "lg" },
        children: [],
      },
      "user-info": {
        type: "Stack",
        props: { direction: "column", gap: "sm" },
        children: ["user-name", "user-role"],
      },
      "user-name": {
        type: "Heading",
        props: { text: "Jane Doe", level: 3 },
        children: [],
      },
      "user-role": {
        type: "Text",
        props: { text: "Senior Software Engineer", variant: "muted" },
        children: [],
      },
      "separator-1": {
        type: "Separator",
        props: {},
        children: [],
      },
      "user-details": {
        type: "Stack",
        props: { direction: "column", gap: "sm" },
        children: ["detail-email", "detail-location", "detail-joined"],
      },
      "detail-email": {
        type: "Text",
        props: { text: "jane.doe@example.com" },
        children: [],
      },
      "detail-location": {
        type: "Text",
        props: { text: "San Francisco, CA" },
        children: [],
      },
      "detail-joined": {
        type: "Badge",
        props: { text: "Member since 2022", variant: "secondary" },
        children: [],
      },
      "action-buttons": {
        type: "Stack",
        props: { direction: "row", gap: "sm" },
        children: ["edit-btn", "message-btn"],
      },
      "edit-btn": {
        type: "Button",
        props: { label: "Edit Profile", variant: "default" },
        children: [],
      },
      "message-btn": {
        type: "Button",
        props: { label: "Send Message", variant: "outline" },
        children: [],
      },
    },
  },
  "Todo List": {
    root: "todo-card",
    state: {
      newTodoText: "",
      todos: [
        { id: "1", title: "Learn json-render", completed: true },
        { id: "2", title: "Build a demo app", completed: false },
        { id: "3", title: "Deploy to production", completed: false },
      ],
    },
    elements: {
      "todo-card": {
        type: "Card",
        props: { title: "Todo List", maxWidth: "md" },
        children: ["todo-content"],
      },
      "todo-content": {
        type: "Stack",
        props: { direction: "column", gap: "md" },
        children: ["add-form", "separator", "todo-list"],
      },
      "add-form": {
        type: "Stack",
        props: { direction: "row", gap: "sm" },
        children: ["todo-input", "add-btn"],
      },
      "todo-input": {
        type: "Input",
        props: {
          label: "",
          name: "newTodo",
          placeholder: "Add a new todo...",
          value: { $bindState: "/newTodoText" },
        },
        children: [],
      },
      "add-btn": {
        type: "Button",
        props: { label: "Add" },
        children: [],
        on: {
          press: {
            action: "pushState",
            params: {
              statePath: "/todos",
              value: {
                id: "$id",
                title: { $state: "/newTodoText" },
                completed: false,
              },
              clearStatePath: "/newTodoText",
            },
          },
        },
      },
      separator: {
        type: "Separator",
        props: {},
        children: [],
      },
      "todo-list": {
        type: "Stack",
        props: { direction: "column", gap: "sm" },
        repeat: { statePath: "/todos", key: "id" },
        children: ["todo-item"],
      },
      "todo-item": {
        type: "Stack",
        props: { direction: "row", gap: "sm", align: "center" },
        children: ["todo-check", "todo-title", "remove-btn"],
      },
      "todo-check": {
        type: "Checkbox",
        props: {
          label: "",
          name: "completed",
          checked: { $bindItem: "completed" },
        },
        children: [],
      },
      "todo-title": {
        type: "Text",
        props: { text: { $item: "title" } },
        children: [],
      },
      "remove-btn": {
        type: "Button",
        props: { label: "Remove", variant: "destructive" },
        children: [],
        on: {
          press: {
            action: "removeState",
            params: {
              statePath: "/todos",
              index: { $index: true },
            },
          },
        },
      },
    },
  },
  "Data Table": {
    root: "table-card",
    elements: {
      "table-card": {
        type: "Card",
        props: { title: "Recent Orders" },
        children: ["orders-table"],
      },
      "orders-table": {
        type: "Table",
        props: {
          columns: ["Order ID", "Customer", "Amount", "Status"],
          rows: [
            ["#1001", "Alice Johnson", "$249.99", "Shipped"],
            ["#1002", "Bob Smith", "$89.50", "Processing"],
            ["#1003", "Carol White", "$399.00", "Delivered"],
            ["#1004", "David Lee", "$149.99", "Pending"],
            ["#1005", "Eve Davis", "$599.00", "Shipped"],
          ],
          caption: "Showing 5 most recent orders",
        },
        children: [],
      },
    },
  },
  "Metrics Dashboard": {
    root: "dashboard",
    elements: {
      dashboard: {
        type: "Stack",
        props: { direction: "column", gap: "lg" },
        children: ["heading", "metrics-grid", "alerts-section"],
      },
      heading: {
        type: "Heading",
        props: { text: "System Overview", level: 2 },
        children: [],
      },
      "metrics-grid": {
        type: "Grid",
        props: { columns: 3, gap: "md" },
        children: ["metric-cpu", "metric-memory", "metric-requests"],
      },
      "metric-cpu": {
        type: "Card",
        props: { title: "CPU Usage" },
        children: ["cpu-content"],
      },
      "cpu-content": {
        type: "Stack",
        props: { direction: "column", gap: "sm" },
        children: ["cpu-value", "cpu-progress"],
      },
      "cpu-value": {
        type: "Heading",
        props: { text: "45%", level: 2 },
        children: [],
      },
      "cpu-progress": {
        type: "Progress",
        props: { value: 45, max: 100, label: "CPU" },
        children: [],
      },
      "metric-memory": {
        type: "Card",
        props: { title: "Memory" },
        children: ["mem-content"],
      },
      "mem-content": {
        type: "Stack",
        props: { direction: "column", gap: "sm" },
        children: ["mem-value", "mem-progress"],
      },
      "mem-value": {
        type: "Heading",
        props: { text: "72%", level: 2 },
        children: [],
      },
      "mem-progress": {
        type: "Progress",
        props: { value: 72, max: 100, label: "Memory" },
        children: [],
      },
      "metric-requests": {
        type: "Card",
        props: { title: "Requests/min" },
        children: ["req-content"],
      },
      "req-content": {
        type: "Stack",
        props: { direction: "column", gap: "sm" },
        children: ["req-value", "req-badge"],
      },
      "req-value": {
        type: "Heading",
        props: { text: "1,247", level: 2 },
        children: [],
      },
      "req-badge": {
        type: "Badge",
        props: { text: "+12% from last hour", variant: "default" },
        children: [],
      },
      "alerts-section": {
        type: "Stack",
        props: { direction: "column", gap: "sm" },
        children: ["alert-warn", "alert-success"],
      },
      "alert-warn": {
        type: "Alert",
        props: {
          title: "High Memory Usage",
          message: "Memory usage has exceeded 70% threshold on 2 servers.",
          type: "warning",
        },
        children: [],
      },
      "alert-success": {
        type: "Alert",
        props: {
          title: "Deployment Complete",
          message: "v2.4.1 has been successfully deployed to all regions.",
          type: "success",
        },
        children: [],
      },
    },
  },
};

type DemoName = keyof typeof demoSpecs;

export default function NoAiPage() {
  const [selected, setSelected] = useState<DemoName>("User Profile Card");

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">No AI Mode</h1>
        <p className="text-sm text-[var(--muted-foreground)] mt-1">
          Pre-defined JSON specs rendered with json-render. No AI required — demonstrates the rendering engine directly.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(Object.keys(demoSpecs) as DemoName[]).map((name) => (
          <button
            key={name}
            onClick={() => setSelected(name)}
            className={`px-3 py-1.5 rounded-md text-sm border transition-colors ${
              selected === name
                ? "bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]"
                : "border-[var(--border)] hover:bg-[var(--accent)]"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SpecCard title="Rendered UI">
          <SpecRenderer spec={demoSpecs[selected]} />
        </SpecCard>

        <SpecCard title="JSON Spec">
          <pre className="text-xs overflow-auto max-h-[600px] bg-[var(--secondary)] p-3 rounded-md">
            {JSON.stringify(demoSpecs[selected], null, 2)}
          </pre>
        </SpecCard>
      </div>
    </div>
  );
}
