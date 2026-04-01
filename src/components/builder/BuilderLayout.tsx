"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useResumeStore } from "@/hooks/useResumeStore";
import { usePrint } from "@/hooks/usePrint";
import FormPanel from "@/components/builder/FormPanel";
import ResumePreview from "@/components/preview/ResumePreview";

type MobileTab = "edit" | "preview";

export default function BuilderLayout() {
  const store = useResumeStore();
  const { handlePrint } = usePrint();
  const [activeTab, setActiveTab] = useState<MobileTab>("edit");
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const previewInnerRef = useRef<HTMLDivElement>(null);

  const scalePreview = useCallback(() => {
    const container = previewContainerRef.current;
    const inner = previewInnerRef.current;
    if (!container || !inner) return;

    const pageWidthMm = 210;
    const pageWidthPx = (pageWidthMm / 25.4) * 96;
    const availableWidth = container.clientWidth - 48;
    const availableHeight = container.clientHeight - 48;
    const scaleX = availableWidth / pageWidthPx;
    const pageHeightPx = (297 / 25.4) * 96;
    const scaleY = availableHeight / pageHeightPx;
    const scale = Math.min(scaleX, scaleY, 1);

    inner.style.transform = `scale(${scale})`;
    inner.style.transformOrigin = "top center";
  }, []);

  useEffect(() => {
    scalePreview();
    window.addEventListener("resize", scalePreview);
    return () => window.removeEventListener("resize", scalePreview);
  }, [scalePreview]);

  useEffect(() => {
    scalePreview();
  }, [activeTab, scalePreview]);

  const handleReset = () => {
    store.resetToDefault();
    setShowResetConfirm(false);
  };

  if (!store.hydrated) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-950">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-800 border-t-zinc-200" />
      </div>
    );
  }

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-zinc-950 print:block print:h-auto print:bg-white">
      {/* Background Orbs Removed for Minimal Look */}

      <div className="hidden h-full md:flex print:block print:h-auto">
        <div className="relative z-10 flex w-[480px] shrink-0 flex-col border-r border-zinc-800/60 bg-zinc-950/60 shadow-2xl backdrop-blur-3xl print:hidden">
          <div className="flex items-center gap-3 border-b border-zinc-800 px-6 py-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100">
              <span className="text-sm font-bold text-zinc-950">R</span>
            </div>
            <h1 className="text-base font-semibold text-zinc-100">
              Resume Builder
            </h1>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5 scrollbar-thin">
            <FormPanel store={store} />
            <div className="h-24" />
          </div>

          <div className="absolute bottom-0 left-0 right-0 border-t border-zinc-800/60 bg-zinc-950/80 px-5 py-4 backdrop-blur-xl">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="group flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-100 px-4 py-3 text-[15px] font-semibold tracking-wide text-zinc-900 shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 6V1H12V6M4 12H2C1.44772 12 1 11.5523 1 11V7C1 6.44772 1.44772 6 2 6H14C14.5523 6 15 6.44772 15 7V11C15 11.5523 14.5523 12 14 12H12M4 9H12V15H4V9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Download PDF
              </button>
              <button
                type="button"
                onClick={store.exportJSON}
                className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-[15px] font-semibold text-zinc-300 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-800/50 hover:text-white active:scale-95"
              >
                JSON
              </button>
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-[15px] font-semibold text-zinc-300 transition-all duration-300 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 active:scale-95"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div
          ref={previewContainerRef}
          className="flex flex-1 items-start justify-center overflow-auto bg-zinc-900/30 py-6 print:block print:overflow-visible print:bg-white print:p-0"
        >
          <div ref={previewInnerRef} className="print:!transform-none">
            <ResumePreview data={store.data} />
          </div>
        </div>
      </div>

      <div className="flex h-full flex-col md:hidden print:hidden">
        <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100">
            <span className="text-xs font-bold text-zinc-950">R</span>
          </div>
          <h1 className="text-sm font-semibold text-zinc-100">
            Resume Builder
          </h1>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === "edit" ? (
              <motion.div
                key="edit"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="absolute inset-0 overflow-y-auto px-4 py-4"
              >
                <FormPanel store={store} />
                <div className="h-40" />
              </motion.div>
            ) : (
              <motion.div
                key="preview"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="absolute inset-0 overflow-auto bg-zinc-900/30 p-4"
              >
                <div
                  ref={previewContainerRef}
                  className="flex min-h-full items-start justify-center"
                >
                  <div ref={previewInnerRef}>
                    <ResumePreview data={store.data} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="border-t border-zinc-800 bg-zinc-950/95 backdrop-blur-md">
          <div className="flex gap-2 px-4 py-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-2 text-xs font-medium text-zinc-900"
            >
              PDF
            </button>
            <button
              type="button"
              onClick={store.exportJSON}
              className="rounded-lg border border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-300"
            >
              JSON
            </button>
            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="rounded-lg border border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-300"
            >
              Reset
            </button>
          </div>
          <div className="flex border-t border-zinc-800">
            <button
              type="button"
              onClick={() => setActiveTab("edit")}
              className={`flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
                activeTab === "edit"
                  ? "text-zinc-100"
                  : "text-zinc-500"
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.5 1.5L14.5 4.5L5 14H2V11L11.5 1.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Edit
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className={`flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
                activeTab === "preview"
                  ? "text-zinc-100"
                  : "text-zinc-500"
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 8C1 8 3.5 3 8 3C12.5 3 15 8 15 8C15 8 12.5 13 8 13C3.5 13 1 8 1 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              Preview
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showResetConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="mx-4 w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl"
            >
              <h3 className="mb-2 text-lg font-semibold text-zinc-100">
                Reset Resume?
              </h3>
              <p className="mb-6 text-sm text-zinc-400">
                This will clear all your data and cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 rounded-lg bg-red-500/10 px-4 py-2.5 text-sm font-medium text-red-400 border border-red-500/20 transition-colors hover:bg-red-500/20 hover:text-red-300"
                >
                  Reset Everything
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
