"use client";

import { useState } from "react";
import Image from "next/image";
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
  ImageIcon,
} from "lucide-react";
import { projects } from "@/lib/data";

interface ProjectMockupProps {
  slug: string;
  className?: string;
}

export function ProjectMockup({ slug, className = "" }: ProjectMockupProps) {
  const [smartMartTab, setSmartMartTab] = useState<
    "screens" | "app" | "rbac" | "analytics" | "cicd"
  >("screens");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const smartMart = projects.find((p) => p.slug === "smartmart");
  const screenshots = smartMart?.screenshots ?? [];

  if (slug === "smartmart") {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl border border-border-strong bg-[#0f0f14] shadow-2xl ${className}`}>
        {/* Device Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-[#16161f] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
            <span className="font-mono text-xs text-muted-foreground">
              SmartMart v1.0.4 · Production Android APK
            </span>
          </div>

          {/* Interactive Tab Switcher */}
          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setSmartMartTab("screens")}
              className={`flex items-center gap-1 rounded px-2 py-1 text-xs transition-colors ${
                smartMartTab === "screens"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <ImageIcon size={12} />
              App Screenshots ({screenshots.length})
            </button>
            <button
              type="button"
              onClick={() => setSmartMartTab("rbac")}
              className={`flex items-center gap-1 rounded px-2 py-1 text-xs transition-colors ${
                smartMartTab === "rbac"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <ShieldCheck size={12} />
              RBAC Architecture
            </button>
            <button
              type="button"
              onClick={() => setSmartMartTab("analytics")}
              className={`flex items-center gap-1 rounded px-2 py-1 text-xs transition-colors ${
                smartMartTab === "analytics"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <BarChart3 size={12} />
              Analytics
            </button>
            <button
              type="button"
              onClick={() => setSmartMartTab("cicd")}
              className={`flex items-center gap-1 rounded px-2 py-1 text-xs transition-colors ${
                smartMartTab === "cicd"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GitBranch size={12} />
              CI/CD Pipeline
            </button>
          </div>
        </div>

        {/* Dynamic Display Area */}
        <div className="min-h-[380px] p-4 sm:p-6 flex flex-col justify-center">
          {smartMartTab === "screens" && (
            <div className="space-y-4">
              {/* Phone Mockup Frame containing active screenshot */}
              <div className="relative mx-auto max-w-[280px] rounded-[36px] border-[6px] border-[#22222e] bg-black shadow-2xl overflow-hidden aspect-[9/18]">
                {/* Notch / Camera Hole */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 h-4 w-20 rounded-full bg-[#111116]" />

                {/* Screenshot Image */}
                <div className="relative h-full w-full">
                  <Image
                    src={screenshots[activeImageIndex]}
                    alt={`SmartMart Screen ${activeImageIndex + 1}`}
                    fill
                    sizes="280px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Thumbnail Gallery Navigation */}
              <div className="flex items-center justify-center gap-2 pt-2">
                {screenshots.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative h-12 w-8 overflow-hidden rounded-md border transition-all ${
                      activeImageIndex === idx
                        ? "border-primary ring-2 ring-primary/40 scale-105"
                        : "border-border opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </button>
                ))}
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
                    JWT Validated (15m Access / 7d Refresh)
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border border-border bg-surface-2 p-3">
                    <span className="font-mono text-xs text-secondary font-bold">
                      CUSTOMER ROLE
                    </span>
                    <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                      <li>• Browse & Search Marketplace</li>
                      <li>• Cart, Coupons & Checkout</li>
                      <li>• Order Tracking & Refunds</li>
                    </ul>
                  </div>
                  <div className="rounded-lg border border-border bg-surface-2 p-3">
                    <span className="font-mono text-xs text-primary font-bold">
                      SELLER ROLE
                    </span>
                    <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                      <li>• Per-color Variant Inventory</li>
                      <li>• Order Fulfillment</li>
                      <li>• Withdrawal & Held Balances</li>
                    </ul>
                  </div>
                  <div className="rounded-lg border border-border bg-surface-2 p-3">
                    <span className="font-mono text-xs text-destructive font-bold">
                      ADMIN ROLE
                    </span>
                    <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                      <li>• Platform Moderation</li>
                      <li>• Approve Refunds/Withdrawals</li>
                      <li>• Report Resolution & Broadcasts</li>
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
                    Total Revenue Tracked
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-primary">
                    $142,850
                  </p>
                  <span className="flex items-center text-[10px] text-success mt-1">
                    <TrendingUp size={10} className="mr-1" /> Verified DB Sync
                  </span>
                </div>
                <div className="rounded-xl border border-border bg-surface p-3">
                  <p className="text-[11px] text-muted-foreground">
                    Passing Test Suite
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-foreground">
                    76 / 76
                  </p>
                  <span className="flex items-center text-[10px] text-success mt-1">
                    <PackageCheck size={10} className="mr-1" /> 100% Passing
                  </span>
                </div>
                <div className="rounded-xl border border-border bg-surface p-3">
                  <p className="text-[11px] text-muted-foreground">
                    Mongoose Models
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-secondary">
                    14 Schemas
                  </p>
                  <span className="text-[10px] text-muted-foreground mt-1">
                    Indexed & Sanitized
                  </span>
                </div>
              </div>

              {/* Chart Bar */}
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <span>MongoDB Atomic Operations & Sales Stream</span>
                  <span className="font-mono text-primary">Node.js 22 Engine</span>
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
                  ✓ [1/5] Checkout repository (main@master)
                </p>
                <p className="text-success">
                  ✓ [2/5] Setup Node.js 22 & React Native bare CLI 0.86
                </p>
                <p className="text-success">
                  ✓ [3/5] Execute Jest & Supertest suites (76 backend + 34 frontend passed)
                </p>
                <p className="text-success">
                  ✓ [4/5] Gradle assembleRelease & keystore sign (upload-keystore.jks)
                </p>
                <p className="text-primary font-bold">
                  ➔ [5/5] Artifact generated: SmartMart-v1.0.4-release.apk (Production Signed)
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
