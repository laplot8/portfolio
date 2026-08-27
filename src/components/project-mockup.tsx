"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ShieldCheck,
  BarChart3,
  GitBranch,
  TrendingUp,
  PackageCheck,
  Server,
  Terminal,
  ImageIcon,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { projects } from "@/lib/data";

interface ProjectMockupProps {
  slug: string;
  className?: string;
}

export function ProjectMockup({ slug, className = "" }: ProjectMockupProps) {
  const [smartMartTab, setSmartMartTab] = useState<
    "screens" | "rbac" | "analytics" | "cicd"
  >("screens");
  const [categoryFilter, setCategoryFilter] = useState<
    "All" | "Customer" | "Admin" | "Email & Auth"
  >("All");
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const smartMart = projects.find((p) => p.slug === "smartmart");
  const screenshots = smartMart?.screenshots ?? [];

  const filteredScreenshots =
    categoryFilter === "All"
      ? screenshots
      : screenshots.filter((s) => s.category === categoryFilter);

  const currentScreenshot = filteredScreenshots[activeImageIndex] || screenshots[0];

  const handlePrev = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? filteredScreenshots.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveImageIndex((prev) =>
      prev === filteredScreenshots.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (!isInView) return;
    if (smartMartTab !== "screens" || filteredScreenshots.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setActiveImageIndex((prev) =>
        prev === filteredScreenshots.length - 1 ? 0 : prev + 1
      );
    }, 3000);
    return () => clearInterval(id);
  }, [isInView, smartMartTab, categoryFilter, filteredScreenshots.length]);

  if (slug === "smartmart") {
    return (
      <div ref={rootRef} className={`relative w-full overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl ${className}`}>
        {/* Device Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-slate-100/70 px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
            <span className="min-w-0 break-words font-mono text-xs text-muted-foreground">
              SmartMart v1.0.4 · Android Release APK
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
              App Screens ({screenshots.length})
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
        <div className="min-h-[360px] p-3 sm:p-5 flex flex-col justify-center">
          {smartMartTab === "screens" && (
            <div className="space-y-4">
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 pb-1">
                {(["All", "Customer", "Admin", "Email & Auth"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategoryFilter(cat);
                      setActiveImageIndex(0);
                    }}
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-all ${
                      categoryFilter === cat
                        ? "border border-primary bg-primary/20 text-primary font-medium"
                        : "border border-border bg-surface text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Android Sleek Clean Frame (Bezel-less Screen Display) */}
              <div className="relative mx-auto w-full max-w-[270px] rounded-[28px] border-[5px] border-[#252533] bg-black shadow-2xl overflow-hidden aspect-[720/1522]">
                {/* Screenshot Image */}
                {currentScreenshot && (
                  <div className="relative h-full w-full">
                    <Image
                      src={currentScreenshot.path}
                      alt={currentScreenshot.title}
                      fill
                      sizes="(max-width: 640px) 270px, 320px"
                      quality={80}
                      className="object-cover object-top"
                    />
                  </div>
                )}

                {/* Previous & Next Controls */}
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-all hover:bg-primary hover:text-black"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-all hover:bg-primary hover:text-black"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Screenshot Title Banner */}
              {currentScreenshot && (
                <div className="text-center pt-1">
                  <span className="inline-block max-w-full break-words rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-primary font-medium">
                    {currentScreenshot.title} ({activeImageIndex + 1}/{filteredScreenshots.length})
                  </span>
                </div>
              )}
            </div>
          )}

          {smartMartTab === "rbac" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-xs text-primary font-semibold">
                    ROLE BASED ACCESS CONTROL (RBAC) ARCHITECTURE
                  </span>
                  <span className="block max-w-full rounded-full bg-success/10 px-2 py-0.5 text-center font-mono text-[10px] leading-tight text-success">
                    JWT Validated (15m Access / 7d Refresh)
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-3">
                  <div className="flex h-full flex-col rounded-lg border border-border bg-surface-2 p-3">
                    <span className="font-mono text-xs text-secondary font-bold">
                      CUSTOMER ROLE
                    </span>
                    <ul className="mt-2 space-y-1 break-words text-xs text-muted-foreground">
                      <li>• Browse & Search Marketplace</li>
                      <li>• Cart, Coupons & Checkout</li>
                      <li>• Order Tracking & Refunds</li>
                    </ul>
                  </div>
                  <div className="flex h-full flex-col rounded-lg border border-border bg-surface-2 p-3">
                    <span className="font-mono text-xs text-primary font-bold">
                      SELLER ROLE
                    </span>
                    <ul className="mt-2 space-y-1 break-words text-xs text-muted-foreground">
                      <li>• Per-color Variant Inventory</li>
                      <li>• Order Fulfillment</li>
                      <li>• Withdrawal & Held Balances</li>
                    </ul>
                  </div>
                  <div className="flex h-full flex-col rounded-lg border border-border bg-surface-2 p-3">
                    <span className="font-mono text-xs text-destructive font-bold">
                      ADMIN ROLE
                    </span>
                    <ul className="mt-2 space-y-1 break-words text-xs text-muted-foreground">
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
              <div className="hidden gap-3 sm:grid sm:grid-cols-3">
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
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground mb-3">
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
            <div className="rounded-xl border border-border bg-slate-900 p-4 font-mono text-xs text-slate-100">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-2 text-slate-400">
                <Terminal size={14} className="shrink-0 text-primary" />
                <span className="min-w-0 break-words">GitHub Actions · Android Release Build Log</span>
              </div>
              <div className="mt-3 space-y-1.5 break-words text-slate-300 text-[11px]">
                <p className="text-emerald-400">
                  ✓ [1/5] Checkout repository (main@master)
                </p>
                <p className="text-emerald-400">
                  ✓ [2/5] Setup Node.js 22 & React Native bare CLI 0.86
                </p>
                <p className="text-emerald-400">
                  ✓ [3/5] Execute Jest & Supertest suites (76 backend + 34 frontend passed)
                </p>
                <p className="text-emerald-400">
                  ✓ [4/5] Gradle assembleRelease & keystore sign (upload-keystore.jks)
                </p>
                <p className="text-amber-400 font-bold">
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
      <div className={`@container overflow-hidden rounded-2xl border border-border-strong bg-surface p-4 shadow-xl ${className}`}>
        <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <Server size={16} className="shrink-0 text-primary" />
            <span className="min-w-0 break-words font-mono text-xs font-semibold text-foreground">
              Pharmacy POS &amp; Inventory System
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-secondary/10 px-2.5 py-0.5 font-mono text-[10px] text-secondary">
            In Progress
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 @2xs:grid-cols-2">
          <div className="min-w-0 rounded-lg border border-border bg-surface p-3">
            <p className="break-words text-[10px] text-muted-foreground">Medicine Stock</p>
            <p className="mt-1 break-words font-mono text-base font-bold text-foreground">
              12,450 Units
            </p>
          </div>
          <div className="min-w-0 rounded-lg border border-border bg-surface p-3">
            <p className="break-words text-[10px] text-muted-foreground">Daily Counter Checkout</p>
            <p className="mt-1 break-words font-mono text-base font-bold text-primary">
              $3,840.00
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "aps-school-college") {
    return (
      <div className={`overflow-hidden rounded-2xl border border-border-strong bg-surface p-4 shadow-xl ${className}`}>
        <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
          <span className="min-w-0 break-words font-mono text-xs font-semibold text-foreground">
            APS School &amp; College Kharian Portal
          </span>
          <span className="shrink-0 rounded-full bg-success/10 px-2.5 py-0.5 font-mono text-[10px] text-success">
            Live
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface-2 p-3">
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
      <div className={`overflow-hidden rounded-2xl border border-border-strong bg-surface p-4 shadow-xl ${className}`}>
        <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <MapPin size={16} className="shrink-0 text-secondary" />
            <span className="min-w-0 break-words font-mono text-xs font-semibold text-foreground">
              FoodOnRoute · GPS Delivery
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] text-primary">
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
