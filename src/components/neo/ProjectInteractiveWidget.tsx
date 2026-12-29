"use client";
import React, { useState } from "react";
import { ChevronLeft, ChevronRight, RefreshCw, SlidersHorizontal, ShieldCheck } from "lucide-react";

interface ProjectInteractiveWidgetProps {
  type: "react-trace" | "rapidfuzz-slider";
}

const REACT_TRACE_STEPS = [
  {
    phase: "THOUGHT",
    badgeColor: "bg-[#38BDF8] text-black",
    title: "Step 1 — Task Decomposition",
    payload: `{\n  "task": "Verify API changelog & summarize breaking changes",\n  "plan": ["search_docs()", "extract_diff()", "verify_citations()"],\n  "budget_remaining": 4\n}`,
    note: "Planner breaks user objective into verifiable sub-steps with a strict retry budget.",
  },
  {
    phase: "TOOL CALL",
    badgeColor: "bg-[#FFDE59] text-black",
    title: "Step 2 — External Inference & Rate Limit",
    payload: `{\n  "provider": "groq/llama-3",\n  "status": 429,\n  "error": "RATE_LIMIT_EXCEEDED",\n  "action": "trigger_fallback_router"\n}`,
    note: "Primary endpoint throttled. Router catches HTTP 429 instead of crashing silently.",
  },
  {
    phase: "BACKTRACK",
    badgeColor: "bg-[#FF7A9E] text-black",
    title: "Step 3 — Budget-Capped Recovery",
    payload: `{\n  "fallback_provider": "nvidia/nim",\n  "reformulated_prompt": "Strict JSON schema + grounded URLs only",\n  "self_correction_event": 41,\n  "budget_remaining": 3\n}`,
    note: "Orchestrator shifts workload to fallback provider and tightens prompt constraints.",
  },
  {
    phase: "EVALUATOR",
    badgeColor: "bg-[#B5E635] text-black",
    title: "Step 4 — Deterministic Verification",
    payload: `{\n  "hallucination_check": "PASS",\n  "citations_verified": true,\n  "benchmark_result": "0/10 unverified failures (was 5/10)"\n}`,
    note: "Evaluator validates every claim against tool output before returning to the user.",
  },
];

export const ProjectInteractiveWidget: React.FC<ProjectInteractiveWidgetProps> = ({
  type,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [threshold, setThreshold] = useState(85);

  if (type === "react-trace") {
    const step = REACT_TRACE_STEPS[stepIdx];
    return (
      <div className="bg-[#0D0D0D] text-white border-[2.5px] border-[#0D0D0D] p-4 sm:p-5 shadow-[5px_5px_0px_0px_#6D4AFF] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-700">
          <div className="flex items-center gap-2 font-mono text-xs font-black uppercase text-[#B5E635]">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>INTERACTIVE ReAct RECOVERY TRACE</span>
          </div>
          <div className="flex items-center gap-1.5">
            {REACT_TRACE_STEPS.map((s, i) => (
              <button
                key={s.phase}
                type="button"
                onClick={() => setStepIdx(i)}
                className={`px-2 py-0.5 font-mono text-[10px] font-black border border-zinc-600 cursor-pointer transition-colors ${
                  i === stepIdx
                    ? "bg-[#B5E635] text-black border-[#B5E635]"
                    : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className={`px-2 py-0.5 font-mono text-[10px] font-black uppercase border border-black ${step.badgeColor}`}>
            {step.phase}
          </span>
          <span className="font-mono text-xs font-bold text-white">{step.title}</span>
        </div>

        <pre className="bg-zinc-950 border border-zinc-800 p-3 font-mono text-[11px] text-[#B5E635] overflow-x-auto leading-relaxed">
          {step.payload}
        </pre>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="font-mono text-[11px] text-zinc-300 flex-1 min-w-[200px]">
            {step.note}
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              disabled={stepIdx === 0}
              aria-label="Previous trace step"
              className="px-2.5 py-1 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-white font-mono text-[11px] font-bold border border-zinc-600 inline-flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> PREV
            </button>
            <button
              type="button"
              onClick={() => setStepIdx((i) => (i + 1) % REACT_TRACE_STEPS.length)}
              aria-label="Next trace step"
              className="px-2.5 py-1 bg-[#6D4AFF] hover:bg-violet-600 text-white font-mono text-[11px] font-bold border border-white/30 inline-flex items-center gap-1 cursor-pointer"
            >
              NEXT <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // RapidFuzz threshold interactive preview (anchored around verified 518 auto / 20 triage at default 85)
  const total = 538;
  const delta = threshold - 85;
  const autoMerged = Math.max(390, Math.min(total, Math.round(518 - delta * 4.5)));
  const manualTriage = total - autoMerged;
  const autoPct = Math.round((autoMerged / total) * 100);

  return (
    <div className="bg-white border-[2.5px] border-[#0D0D0D] p-4 sm:p-5 shadow-[5px_5px_0px_0px_#0D0D0D] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-200">
        <div className="flex items-center gap-2 font-mono text-xs font-black uppercase text-[#0D0D0D]">
          <SlidersHorizontal className="w-4 h-4 text-[#6D4AFF]" />
          <span>RAPIDFUZZ THRESHOLD SIMULATOR</span>
        </div>
        <span className="font-mono text-[10px] font-bold uppercase bg-[#FFDE59] border border-[#0D0D0D] px-2 py-0.5 text-black">
          INTERACTIVE PREVIEW
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-xs font-bold">
          <label htmlFor="rapidfuzz-threshold">Similarity Cutoff</label>
          <span className="text-[#6D4AFF] font-black">{threshold}% {threshold === 85 && "(Actual Default)"}</span>
        </div>
        <input
          id="rapidfuzz-threshold"
          type="range"
          min={70}
          max={98}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          className="w-full accent-[#6D4AFF] cursor-pointer"
        />
      </div>

      <div className="w-full h-5 border-[2px] border-[#0D0D0D] flex overflow-hidden">
        <div
          className="bg-[#B5E635] h-full transition-all duration-200"
          style={{ width: `${autoPct}%` }}
        />
        <div
          className="bg-[#38BDF8] h-full transition-all duration-200"
          style={{ width: `${100 - autoPct}%` }}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 font-mono text-xs">
        <div className="bg-[#F4FCE3] border-[2px] border-[#0D0D0D] p-2.5 flex items-center justify-between">
          <span className="font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" /> AUTO MERGE
          </span>
          <span className="font-black text-sm">{autoMerged}</span>
        </div>
        <div className="bg-[#E0F2FE] border-[2px] border-[#0D0D0D] p-2.5 flex items-center justify-between">
          <span className="font-bold">MANUAL TRIAGE</span>
          <span className="font-black text-sm">{manualTriage}</span>
        </div>
      </div>

      <p className="font-mono text-[10px] text-zinc-600">
        Baseline at 85% reflects verified MessyData output (<strong>518 auto / 20 triage</strong>). Lowering the cutoff increases auto-merge risk; raising it routes borderline matches to human review.
      </p>
    </div>
  );
};

export default ProjectInteractiveWidget;
