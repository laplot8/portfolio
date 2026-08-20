"use client";

import { useState } from "react";
import {
  ShoppingBag,
  ShieldCheck,
  BarChart3,
  GitBranch,
  Search,
  ShoppingCart,
  Star,
  MapPin,
  TrendingUp,
  PackageCheck,
  Server,
  Terminal,
} from "lucide-react";

interface ProjectMockupProps {
  slug: string;
  className?: string;
}

export function ProjectMockup({ slug, className = "" }: ProjectMockupProps) {
  const [smartMartTab, setSmartMartTab] = useState<
    "app" | "rbac" | "analytics" | "cicd"
  >("app");

  if (slug === "smartmart") {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl border border-border-strong bg-[#0f0f14] shadow-2xl ${className}`}>
        {/* Device Header Bar */}
        <div className="flex items-center justify-between border-b border-border bg-[#16161f] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
            <span className="ml-2 font-mono text-xs text-muted-foreground">
              SmartMart v1.0.4 · Android Release APK
            </span>
          </div>

          {/* Interactive Screen Switcher */}
          <div className="flex items-center gap-1 rounded-lg border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setSmartMartTab("app")}
              className={`flex items-center gap-1.5 rounded px-2 py-1 text-xs transition-colors ${
                smartMartTab === "app"
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <ShoppingBag size={12} />
              App UI
            </button>
            <button
              type="button"
              onClick={() => setSmartMartTab("rbac")}
              className={`flex items-center gap-1.5 rounded px-2 py-1 text-xs transition-colors ${
                smartMartTab === "rbac"
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <ShieldCheck size={12} />
              RBAC Auth
            </button>
            <button
              type="button"
              onClick={() => setSmartMartTab("analytics")}
              className={`flex items-center gap-1.5 rounded px-2 py-1 text-xs transition-colors ${
                smartMartTab === "analytics"
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <BarChart3 size={12} />
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => setSmartMartTab("cicd")}
              className={`flex items-center gap-1.5 rounded px-2 py-1 text-xs transition-colors ${
                smartMartTab === "cicd"
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GitBranch size={12} />
              CI/CD Pipeline
            </button>
          </div>
        </div>

        {/* Dynamic Display Area */}
        <div className="min-h-[320px] p-6">
          {smartMartTab === "app" && (
            <div className="mx-auto max-w-sm rounded-3xl border border-border-strong bg-[#09090d] p-4 shadow-2xl">
              {/* Phone Status Bar */}
              <div className="mb-3 flex items-center justify-between text-[10px] text-muted-foreground">
                <span>09:41</span>
                <div className="h-2 w-12 rounded-full bg-border-strong" />
                <span>5G · 100%</span>
              </div>

              {/* App Header */}
              <div className="flex items-center justify-between rounded-xl bg-surface-2 p-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">
                    SM
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      SmartMart
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Gujranwala Marketplace
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <ShoppingCart size={18} className="text-muted-foreground" />
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary font-mono text-[9px] text-primary-foreground font-bold">
                    3
                  </span>
                </div>
              </div>

              {/* Search Bar */}
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs text-muted-foreground">
                <Search size={14} />
                <span>Search products, electronics, groceries...</span>
              </div>

              {/* Featured Cards */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-border bg-surface p-2.5">
                  <div className="h-20 w-full rounded-lg bg-surface-2 flex items-center justify-center text-primary font-mono text-xs">
                    🎧 Wireless Earbuds
                  </div>
                  <p className="mt-2 text-xs font-medium text-foreground">
                    Pro Sound 2026
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="font-mono text-xs text-primary font-semibold">
                      $49.99
                    </span>
                    <span className="flex items-center text-[10px] text-yellow-400">
                      <Star size={10} className="fill-yellow-400 mr-0.5" /> 4.9
                    </span>
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-surface p-2.5">
                  <div className="h-20 w-full rounded-lg bg-surface-2 flex items-center justify-center text-secondary font-mono text-xs">
                    ⌚ Smart Watch X
                  </div>
                  <p className="mt-2 text-xs font-medium text-foreground">
                    Fitness Tracker
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="font-mono text-xs text-primary font-semibold">
                      $89.00
                    </span>
                    <span className="flex items-center text-[10px] text-yellow-400">
                      <Star size={10} className="fill-yellow-400 mr-0.5" /> 4.8
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {smartMartTab === "rbac" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-primary font-semibold">
                    ROLE BASED ACCESS CONTROL (RBAC) ARCHITECTURE
                  </span>
                  <span className="rounded-full bg-success/10 px-2 py-0.5 font-mono text-[10px] text-success">
                    JWT Validated
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border border-border bg-surface-2 p-3">
                    <span className="font-mono text-xs text-secondary font-bold">
                      BUYER ROLE
                    </span>
                    <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                      <li>• Browse Marketplace</li>
                      <li>• Cart & Checkout</li>
                      <li>• Track Order Status</li>
                    </ul>
                  </div>
                  <div className="rounded-lg border border-border bg-surface-2 p-3">
                    <span className="font-mono text-xs text-primary font-bold">
                      SELLER ROLE
                    </span>
                    <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                      <li>• Manage Inventory</li>
                      <li>• Process Orders</li>
                      <li>• Payout Analytics</li>
                    </ul>
                  </div>
                  <div className="rounded-lg border border-border bg-surface-2 p-3">
                    <span className="font-mono text-xs text-destructive font-bold">
                      ADMIN ROLE
                    </span>
                    <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                      <li>• Platform Moderation</li>
                      <li>• Dispute Resolution</li>
                      <li>• System Logs</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {smartMartTab === "analytics" && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-border bg-surface p-3">
                  <p className="text-[11px] text-muted-foreground">
                    Total Marketplace Revenue
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-primary">
                    $142,850
                  </p>
                  <span className="flex items-center text-[10px] text-success mt-1">
                    <TrendingUp size={10} className="mr-1" /> +18.4% this month
                  </span>
                </div>
                <div className="rounded-xl border border-border bg-surface p-3">
                  <p className="text-[11px] text-muted-foreground">
                    Active Orders
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-foreground">
                    1,248
                  </p>
                  <span className="flex items-center text-[10px] text-success mt-1">
                    <PackageCheck size={10} className="mr-1" /> 98.2% delivered
                  </span>
                </div>
                <div className="rounded-xl border border-border bg-surface p-3">
                  <p className="text-[11px] text-muted-foreground">
                    Verified Sellers
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-secondary">
                    340+
                  </p>
                  <span className="text-[10px] text-muted-foreground mt-1">
                    Active sellers
                  </span>
                </div>
              </div>

              {/* Animated Chart Visual Placeholder */}
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <span>Sales Volume Overview</span>
                  <span className="font-mono text-primary">2026 Live Stream</span>
                </div>
                <div className="flex h-24 items-end justify-between gap-2 pt-4">
                  {[40, 65, 45, 80, 95, 75, 110, 85, 120, 100, 130, 145].map(
                    (val, i) => (
                      <div
                        key={i}
                        className="w-full rounded-t bg-primary/80 hover:bg-primary transition-all"
                        style={{ height: `${(val / 150) * 100}%` }}
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {smartMartTab === "cicd" && (
            <div className="rounded-xl border border-border bg-[#09090c] p-4 font-mono text-xs text-foreground">
              <div className="flex items-center gap-2 border-b border-border pb-2 text-muted-foreground">
                <Terminal size={14} className="text-primary" />
                <span>GitHub Actions · Android Release Build Log</span>
              </div>
              <div className="mt-3 space-y-1.5 text-muted-foreground text-[11px]">
                <p className="text-success">
                  ✓ [1/5] Checkout repository (main@2c6a275)
                </p>
                <p className="text-success">
                  ✓ [2/5] Setup Node.js 20 & React Native CLI
                </p>
                <p className="text-success">
                  ✓ [3/5] Execute Jest & Supertest suites (42 passed)
                </p>
                <p className="text-success">
                  ✓ [4/5] Gradle assembleRelease & keystore sign
                </p>
                <p className="text-primary font-bold">
                  ➔ [5/5] Artifact generated: SmartMart-v1.0.4-release.apk (48.2 MB)
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (slug === "pharmacy-pos") {
    return (
      <div className={`overflow-hidden rounded-2xl border border-border-strong bg-[#0f0f14] p-4 shadow-xl ${className}`}>
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <Server size={16} className="text-primary" />
            <span className="font-mono text-xs font-semibold text-foreground">
              Pharmacy POS & Inventory System
            </span>
          </div>
          <span className="rounded-full bg-secondary/10 px-2.5 py-0.5 font-mono text-[10px] text-secondary">
            In Progress
          </span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-border bg-surface p-3">
            <p className="text-[10px] text-muted-foreground">Medicine Stock</p>
            <p className="mt-1 font-mono text-base font-bold text-foreground">
              12,450 Units
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-3">
            <p className="text-[10px] text-muted-foreground">Daily Counter Checkout</p>
            <p className="mt-1 font-mono text-base font-bold text-primary">
              $3,840.00
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "aps-school-college") {
    return (
      <div className={`overflow-hidden rounded-2xl border border-border-strong bg-[#0f0f14] p-4 shadow-xl ${className}`}>
        <div className="flex items-center justify-between border-b border-border pb-3">
          <span className="font-mono text-xs font-semibold text-foreground">
            APS School & College Kharian Portal
          </span>
          <span className="rounded-full bg-success/10 px-2.5 py-0.5 font-mono text-[10px] text-success">
            Live
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-surface-2 p-3">
          <span className="text-xs text-muted-foreground">
            Role-Based Admin Dashboard (8 Pages)
          </span>
          <span className="font-mono text-xs text-primary">Auth Active</span>
        </div>
      </div>
    );
  }

  if (slug === "foodonroute") {
    return (
      <div className={`overflow-hidden rounded-2xl border border-border-strong bg-[#0f0f14] p-4 shadow-xl ${className}`}>
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-secondary" />
            <span className="font-mono text-xs font-semibold text-foreground">
              FoodOnRoute · GPS Delivery
            </span>
          </div>
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] text-primary">
            Shipped Concept
          </span>
        </div>
        <div className="mt-3 rounded-lg border border-border bg-surface p-3 font-mono text-xs text-muted-foreground">
          Real-time GPS delivery ordering & order-ahead scheduling
        </div>
      </div>
    );
  }

  return null;
}
