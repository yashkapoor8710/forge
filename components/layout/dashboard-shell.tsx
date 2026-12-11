"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Bell,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clock3,
  FolderKanban,
  GitBranch,
  LayoutDashboard,
  ListTodo,
  Menu,
  Plus,
  Settings,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { MetricCard } from "@/components/dashboard/metric-card";

const navigation = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Projects", icon: FolderKanban },
  { label: "My Tasks", icon: ListTodo },
  { label: "AI Assistant", icon: BrainCircuit },
  { label: "Integrations", icon: GitBranch },
];

const metrics = [
  {
    label: "Active Projects",
    value: "04",
    change: "Across your workspace",
    icon: FolderKanban,
    color: "text-violet-400",
  },
  {
    label: "Open Tasks",
    value: "12",
    change: "Across all projects",
    icon: CheckCircle2,
    color: "text-emerald-400",
  },
  {
    label: "GitHub Commits",
    value: "28",
    change: "Development activity",
    icon: GitBranch,
    color: "text-blue-400",
  },
  {
    label: "AI Insights",
    value: "08",
    change: "Generated insights",
    icon: Sparkles,
    color: "text-amber-400",
  },
];

const activities = [
  {
    title: "Project architecture initialized",
    project: "Forge",
    time: "Today",
    icon: GitBranch,
  },
  {
    title: "Dashboard foundation created",
    project: "Forge",
    time: "Today",
    icon: LayoutDashboard,
  },
  {
    title: "Development environment configured",
    project: "Forge",
    time: "Yesterday",
    icon: Zap,
  },
];

export function DashboardShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      {/* Mobile backdrop */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 cursor-default bg-black/60 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        id="forge-sidebar"
        aria-label="Main navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-white/[0.07] bg-[#111114] transition-transform duration-300 lg:z-20 lg:w-64 lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/[0.07] px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
              <Zap size={19} className="text-white" />
            </div>
            <span className="text-lg font-semibold tracking-tight">
              forge<span className="text-violet-400">.</span>
            </span>
          </div>

          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-md p-1 text-zinc-400 transition hover:bg-white/5 hover:text-white lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-4 py-7">
          <div>
            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Workspace
            </p>

            <nav className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    aria-current={item.active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm ${
                      item.active
                        ? "bg-violet-500/10 text-violet-300"
                        : "text-zinc-400"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={17} />
                      <span>{item.label}</span>
                    </div>

                    {item.active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          <div>
            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Preferences
            </p>

            <div className="space-y-1 text-sm text-zinc-400">
              <div className="flex items-center gap-3 rounded-lg px-3 py-2.5">
                <Settings size={17} />
                Settings
              </div>
              <div className="flex items-center gap-3 rounded-lg px-3 py-2.5">
                <CircleHelp size={17} />
                Help &amp; Support
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.07] p-4">
          <div className="flex items-center gap-3 rounded-lg p-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500/20 text-sm font-semibold text-violet-300">
              YK
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">Workspace Owner</p>
              <p className="text-xs text-zinc-500">Personal workspace</p>
            </div>
            <ChevronDown size={16} className="text-zinc-500" />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/[0.07] bg-[#09090B]/90 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="forge-sidebar"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="rounded-md p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white lg:hidden"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div>
              <p className="text-sm font-medium">Overview</p>
              <p className="hidden text-xs text-zinc-500 sm:block">
                Your engineering workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-500 sm:flex">
              <span>Search anything</span>
              <kbd className="rounded border border-white/10 px-1.5 py-0.5">
                ⌘ K
              </kbd>
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="text-zinc-400 transition hover:text-white"
            >
              <Bell size={19} />
            </button>

            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-500/20 text-xs font-semibold text-violet-300">
              YK
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] space-y-8 p-5 sm:p-8">
          <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm text-zinc-500">
                Friday, December 11, 2026
              </p>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Welcome to Forge<span className="text-violet-400">.</span>
              </h1>
              <p className="mt-2 text-sm text-zinc-400">
                Your engineering workspace, all in one place.
              </p>
            </div>

            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-500"
            >
              <Plus size={17} />
              Explore workspace
            </Link>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
              <MetricCard
                key={metric.label}
                label={metric.label}
                value={metric.value}
                description={metric.change}
                icon={metric.icon}
                color={metric.color}
              />
            ))}
          </section>

          <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
            <div
              id="activity"
              className="rounded-xl border border-white/[0.07] bg-[#111114] p-6 xl:col-span-2"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold">Engineering activity</h2>
                  <p className="mt-1 text-xs text-zinc-500">
                    Recent updates across your workspace
                  </p>
                </div>
                <Activity size={19} className="text-zinc-500" />
              </div>

              <div className="mt-7 space-y-6">
                {activities.map((activity) => {
                  const Icon = activity.icon;

                  return (
                    <div
                      key={activity.title}
                      className="flex items-start gap-4"
                    >
                      <div className="rounded-lg bg-white/[0.05] p-2.5 text-violet-300">
                        <Icon size={17} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium">{activity.title}</p>
                        <p className="mt-1 text-xs text-zinc-500">
                          {activity.project}
                        </p>
                      </div>
                      <span className="whitespace-nowrap text-xs text-zinc-500">
                        {activity.time}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              id="projects"
              className="rounded-xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-[#111114] p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                <BrainCircuit size={21} />
              </div>

              <h2 className="mt-5 font-semibold">Meet your AI assistant</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                An intelligent engineering companion to help understand
                projects, explore codebases and improve development workflows.
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs font-medium text-violet-300">
                <Sparkles size={15} />
                Coming soon
                <ArrowUpRight size={14} />
              </div>
            </div>
          </section>

          <footer className="flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-5 text-xs text-zinc-600 sm:flex-row">
            <span>Forge Engineering Workspace</span>
            <span className="flex items-center gap-2">
              <Clock3 size={13} />
              Built with intention.
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
}
